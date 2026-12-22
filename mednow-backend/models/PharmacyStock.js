const mongoose = require("mongoose");

// One row per (pharmacy, medicine) pair - lets each pharmacy set its own
// price/stock for a catalog item, matching the "aggregator model" from the plan.
const pharmacyStockSchema = new mongoose.Schema(
  {
    pharmacy: { type: mongoose.Schema.Types.ObjectId, ref: "Pharmacy", required: true },
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number },
    stockQty: { type: Number, default: 0, min: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

pharmacyStockSchema.index({ pharmacy: 1, medicine: 1 }, { unique: true });

module.exports = mongoose.model("PharmacyStock", pharmacyStockSchema);
