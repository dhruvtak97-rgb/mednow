const mongoose = require("mongoose");

const pharmacySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    licenseNumber: { type: String, required: true, trim: true },
    licenseVerified: { type: Boolean, default: false }, // admin sets true after checking drug license
    phone: { type: String, required: true },
    address: {
      line1: String,
      city: String,
      pincode: String,
    },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true }, // [lng, lat]
    },
    deliveryRadiusKm: { type: Number, default: 3 },
    isOnline: { type: Boolean, default: false }, // toggled by pharmacy panel - accepting orders or not
    avgAcceptTimeSec: { type: Number, default: 0 }, // for SLA analytics
    rating: { type: Number, default: 5, min: 0, max: 5 },
  },
  { timestamps: true }
);

pharmacySchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Pharmacy", pharmacySchema);
