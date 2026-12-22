const Order = require("../models/Order");
const Rider = require("../models/Rider");
const Medicine = require("../models/Medicine");
const { findFulfillablePharmacy, findNearestRider, estimateOrderEta } = require("../utils/matchingEngine");
const { distanceKm } = require("../utils/geo");
const { getIo } = require("../utils/socket");

const SLA_MINUTES = 20;
const ACCEPT_WINDOW_SEC = Number(process.env.ORDER_ACCEPT_TIMEOUT_SEC) || 60;

// Allowed forward transitions - keeps the state machine honest server-side.
const NEXT_STATUS = {
  placed: ["accepted", "rejected", "cancelled"],
  accepted: ["packed", "cancelled"],
  packed: ["picked_up", "cancelled"],
  picked_up: ["delivered"],
  delivered: [],
  rejected: [],
  cancelled: [],
};

function generateOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

// @route POST /api/orders  (customer places an order)
// Runs the matching engine synchronously: nearest pharmacy with stock,
// then nearest available rider, then computes the ETA + SLA deadline.
const placeOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress, prescriptionUrl } = req.body;

    if (!items || !items.length || !deliveryAddress?.location?.coordinates) {
      return res.status(400).json({ message: "items and deliveryAddress.location are required" });
    }

    // Snapshot medicine details + check if any item needs an Rx.
    const medicineDocs = await Medicine.find({ _id: { $in: items.map((i) => i.medicine) } });
    const medicineMap = new Map(medicineDocs.map((m) => [String(m._id), m]));
    const requiresRx = medicineDocs.some((m) => m.requiresRx);

    if (requiresRx && !prescriptionUrl) {
      return res.status(400).json({ message: "Prescription required for one or more items" });
    }

    const customerCoords = deliveryAddress.location.coordinates;

    const match = await findFulfillablePharmacy(items, customerCoords);
    if (!match) {
      return res.status(409).json({ message: "No nearby pharmacy can fulfill this order right now" });
    }

    const riderMatch = await findNearestRider(match.pharmacy.location.coordinates);
    // Order can still be placed without a rider pre-assigned - dispatch can
    // retry rider assignment after the pharmacy accepts (packing takes a few min anyway).

    const itemsTotal = match.priced.reduce((sum, i) => sum + i.price * i.qty, 0);
    const deliveryFee = 15; // flat fee placeholder - replace with distance-based pricing later
    const grandTotal = itemsTotal + deliveryFee;

    const pharmacyToCustomerKm = distanceKm(match.pharmacy.location.coordinates, customerCoords);
    const etaMinutes = estimateOrderEta({
      riderToPharmacyKm: riderMatch ? riderMatch.distanceKm : 1,
      pharmacyToCustomerKm,
    });

    const now = new Date();

    const order = await Order.create({
      customer: req.user._id,
      pharmacy: match.pharmacy._id,
      rider: riderMatch ? riderMatch.rider._id : null,
      items: match.priced.map((i) => ({
        medicine: i.medicine,
        name: medicineMap.get(String(i.medicine))?.name,
        price: i.price,
        qty: i.qty,
      })),
      itemsTotal,
      deliveryFee,
      grandTotal,
      deliveryAddress,
      requiresRx,
      prescriptionUrl: prescriptionUrl || null,
      rxApproved: requiresRx ? null : true,
      placedAt: now,
      slaDeadline: new Date(now.getTime() + SLA_MINUTES * 60 * 1000),
      acceptWindowExpiresAt: new Date(now.getTime() + ACCEPT_WINDOW_SEC * 1000),
      otp: generateOtp(),
    });

    if (riderMatch) {
      await Rider.findByIdAndUpdate(riderMatch.rider._id, { activeOrder: order._id, isAvailable: false });
    }

    getIo().to(`pharmacy:${match.pharmacy._id}`).emit("order:new", { orderId: order._id });

    res.status(201).json({
      order,
      etaMinutes,
      pharmacy: { id: match.pharmacy._id, name: match.pharmacy.name, distanceKm: match.distanceKm },
    });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/orders/:id/status  (pharmacy/rider advances the state machine)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, otp } = req.body;
    const order = await Order.findById(req.params.id).select("+otp");

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.requiresRx && order.rxApproved !== true && status !== "cancelled") {
      return res.status(400).json({ message: "Order is blocked pending prescription approval" });
    }

    const allowed = NEXT_STATUS[order.status] || [];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `Cannot move from ${order.status} to ${status}` });
    }

    // Delivery confirmation requires the OTP the rider collects from the customer.
    if (status === "delivered") {
      if (!otp || otp !== order.otp) {
        return res.status(400).json({ message: "Invalid or missing delivery OTP" });
      }
    }

    order.status = status;
    const now = new Date();
    if (status === "accepted") order.acceptedAt = now;
    if (status === "packed") order.packedAt = now;
    if (status === "picked_up") order.pickedUpAt = now;
    if (status === "delivered") {
      order.deliveredAt = now;
      order.slaBreached = now > order.slaDeadline;
      if (order.rider) {
        await Rider.findByIdAndUpdate(order.rider, {
          activeOrder: null,
          isAvailable: true,
          $inc: { totalDeliveries: 1 },
        });
      }
    }
    if (status === "cancelled" && order.rider) {
      await Rider.findByIdAndUpdate(order.rider, { activeOrder: null, isAvailable: true });
    }

    await order.save();

    getIo().to(`order:${order._id}`).emit("order:status", { orderId: order._id, status: order.status });

    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/orders/:id
const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("pharmacy", "name phone location")
      .populate("rider");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/orders/mine  (customer's own order history)
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/orders/:id/rx-review  (pharmacist mock review, admin/pharmacy_owner)
const reviewPrescription = async (req, res, next) => {
  try {
    const { approved } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { rxApproved: Boolean(approved), rxReviewedBy: req.user._id },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/orders/sla-report  (admin - SLA breach analytics from roadmap section 7)
const getSlaReport = async (req, res, next) => {
  try {
    const total = await Order.countDocuments({ status: "delivered" });
    const breached = await Order.countDocuments({ status: "delivered", slaBreached: true });
    const activeLate = await Order.countDocuments({
      status: { $in: ["placed", "accepted", "packed", "picked_up"] },
      slaDeadline: { $lt: new Date() },
    });

    res.json({
      deliveredTotal: total,
      slaBreachedCount: breached,
      slaBreachRate: total ? Number(((breached / total) * 100).toFixed(1)) : 0,
      currentlyLateOrders: activeLate,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  placeOrder,
  updateOrderStatus,
  getOrder,
  getMyOrders,
  reviewPrescription,
  getSlaReport,
};
