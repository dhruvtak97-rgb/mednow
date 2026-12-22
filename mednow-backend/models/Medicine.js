const mongoose = require("mongoose");

// Master catalog item (shared across pharmacies) - like a product master
const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    genericName: { type: String, trim: true, index: true }, // salt/generic name
    brand: { type: String, trim: true },
    category: { type: String, trim: true }, // e.g. Pain Relief, Diabetes, Wellness
    requiresRx: { type: Boolean, default: false }, // Schedule H/H1/X -> true
    unit: { type: String, default: "strip" }, // strip, bottle, tube, etc.
    imageUrl: String,
    description: String,
  },
  { timestamps: true }
);

medicineSchema.index({ name: "text", genericName: "text" });

module.exports = mongoose.model("Medicine", medicineSchema);
