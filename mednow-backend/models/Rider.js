const mongoose = require("mongoose");

const riderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vehicleType: { type: String, enum: ["bike", "scooter", "cycle"], default: "bike" },
    isAvailable: { type: Boolean, default: false }, // online + not on an active order
    currentLocation: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] }, // [lng, lat], updated via socket
    },
    activeOrder: { type: mongoose.Schema.Types.ObjectId, ref: "Order", default: null },
    totalDeliveries: { type: Number, default: 0 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
  },
  { timestamps: true }
);

riderSchema.index({ currentLocation: "2dsphere" });

module.exports = mongoose.model("Rider", riderSchema);
