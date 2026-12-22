const Medicine = require("../models/Medicine");
const Pharmacy = require("../models/Pharmacy");
const PharmacyStock = require("../models/PharmacyStock");

// @route GET /api/catalog/search?q=paracetamol&lat=..&lng=..
// Searches the master catalog, then checks which nearby pharmacies actually
// stock each result - this is what "browse by name/salt name" means in practice.
const searchMedicines = async (req, res, next) => {
  try {
    const { q, lat, lng, radiusKm } = req.query;

    // No search term yet = browse everything, like an e-commerce category page.
    const medicines = q
      ? await Medicine.find({ $text: { $search: q } }).limit(30)
      : await Medicine.find({}).limit(50);

    if (!lat || !lng) {
      // No location given - return catalog matches without availability info.
      return res.json({ medicines });
    }

    const radius = Number(radiusKm) || Number(process.env.DEFAULT_SEARCH_RADIUS_KM) || 3;

    const nearbyPharmacies = await Pharmacy.find({
      isOnline: true,
      licenseVerified: true,
      location: {
        $geoWithin: { $centerSphere: [[Number(lng), Number(lat)], radius / 6378.1] },
      },
    }).select("_id");

    const pharmacyIds = nearbyPharmacies.map((p) => p._id);

    const results = await Promise.all(
      medicines.map(async (med) => {
        const stockEntries = await PharmacyStock.find({
          medicine: med._id,
          pharmacy: { $in: pharmacyIds },
          isAvailable: true,
          stockQty: { $gt: 0 },
        })
          .populate("pharmacy", "name location rating")
          .sort({ price: 1 });

        return {
          medicine: med,
          availableAt: stockEntries.length,
          cheapestOption: stockEntries[0] || null,
        };
      })
    );

    res.json({ results });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/catalog/:id
const getMedicineById = async (req, res, next) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    res.json({ medicine });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/catalog (admin/pharmacy_owner adds to master catalog)
const createMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json({ medicine });
  } catch (err) {
    next(err);
  }
};

module.exports = { searchMedicines, getMedicineById, createMedicine };
