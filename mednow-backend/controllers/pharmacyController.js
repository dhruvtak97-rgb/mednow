const Pharmacy = require("../models/Pharmacy");
const PharmacyStock = require("../models/PharmacyStock");

// @route POST /api/pharmacies  (pharmacy_owner onboards their store)
const createPharmacy = async (req, res, next) => {
  try {
    const { name, licenseNumber, phone, address, lng, lat, deliveryRadiusKm } = req.body;

    if (!name || !licenseNumber || !phone || lng === undefined || lat === undefined) {
      return res.status(400).json({ message: "Missing required pharmacy fields" });
    }

    const pharmacy = await Pharmacy.create({
      owner: req.user._id,
      name,
      licenseNumber,
      phone,
      address,
      location: { type: "Point", coordinates: [Number(lng), Number(lat)] },
      deliveryRadiusKm: deliveryRadiusKm || 3,
    });

    res.status(201).json({
      pharmacy,
      note: "Pending admin verification of drug license before it can go online.",
    });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/pharmacies/:id/online  (toggle accepting orders)
const setOnlineStatus = async (req, res, next) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });

    if (String(pharmacy.owner) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not your pharmacy" });
    }

    if (!pharmacy.licenseVerified) {
      return res.status(400).json({ message: "License not yet verified by admin" });
    }

    pharmacy.isOnline = Boolean(req.body.isOnline);
    await pharmacy.save();

    res.json({ pharmacy });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/pharmacies/:id/verify  (admin only)
const verifyLicense = async (req, res, next) => {
  try {
    const pharmacy = await Pharmacy.findByIdAndUpdate(
      req.params.id,
      { licenseVerified: true },
      { new: true }
    );
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });
    res.json({ pharmacy });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/pharmacies/:id/stock  (add or update a stock/price entry)
const upsertStock = async (req, res, next) => {
  try {
    const { medicineId, price, mrp, stockQty } = req.body;
    const pharmacyId = req.params.id;

    const pharmacy = await Pharmacy.findById(pharmacyId);
    if (!pharmacy) return res.status(404).json({ message: "Pharmacy not found" });
    if (String(pharmacy.owner) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not your pharmacy" });
    }

    const stock = await PharmacyStock.findOneAndUpdate(
      { pharmacy: pharmacyId, medicine: medicineId },
      { price, mrp, stockQty, isAvailable: stockQty > 0 },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({ stock });
  } catch (err) {
    next(err);
  }
};

module.exports = { createPharmacy, setOnlineStatus, verifyLicense, upsertStock };
