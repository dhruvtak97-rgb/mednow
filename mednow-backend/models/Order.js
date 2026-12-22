const mongoose = require("mongoose");

// Valid forward transitions for the order state machine (Phase 2/3 of the roadmap).
// placed -> accepted -> packed -> picked_up -> delivered
// placed -> rejected (pharmacy declines / times out)
// placed|accepted|packed -> cancelled (customer/admin cancels)
const ORDER_STATUSES = [
  "placed",
  "accepted",
  "packed",
  "picked_up",
  "delivered",
  "rejected",
  "cancelled",
];

const orderItemSchema = new mongoose.Schema(
  {
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
    name: String, // snapshot at order time
    price: Number, // snapshot at order time
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    pharmacy: { type: mongoose.Schema.Types.ObjectId, ref: "Pharmacy", required: true },
    rider: { type: mongoose.Schema.Types.ObjectId, ref: "Rider", default: null },

    items: [orderItemSchema],
    itemsTotal: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },

    deliveryAddress: {
      line1: String,
      city: String,
      pincode: String,
      location: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], required: true }, // [lng, lat]
      },
    },

    status: { type: String, enum: ORDER_STATUSES, default: "placed" },

    // Rx flow (Phase 4 - optional, modeled here as a mock/simulated review)
    requiresRx: { type: Boolean, default: false },
    prescriptionUrl: { type: String, default: null },
    rxApproved: { type: Boolean, default: null }, // null = pending, true/false once reviewed
    rxReviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

    // SLA / timing - the actual differentiator per the roadmap's "pro" section
    placedAt: { type: Date, default: Date.now },
    acceptedAt: Date,
    packedAt: Date,
    pickedUpAt: Date,
    deliveredAt: Date,
    slaDeadline: Date, // placedAt + 20 minutes, used to flag breaches
    slaBreached: { type: Boolean, default: false },

    acceptWindowExpiresAt: Date, // pharmacy must accept/reject before this (default 60s)

    otp: { type: String, select: false }, // for delivery confirmation
  },
  { timestamps: true }
);

orderSchema.index({ "deliveryAddress.location": "2dsphere" });
orderSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("Order", orderSchema);
module.exports.ORDER_STATUSES = ORDER_STATUSES;
