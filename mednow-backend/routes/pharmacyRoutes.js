const express = require("express");
const {
  createPharmacy,
  setOnlineStatus,
  verifyLicense,
  upsertStock,
} = require("../controllers/pharmacyController");
const { protect, restrictTo } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, restrictTo("pharmacy_owner", "admin"), createPharmacy);
router.patch("/:id/online", protect, restrictTo("pharmacy_owner", "admin"), setOnlineStatus);
router.patch("/:id/verify", protect, restrictTo("admin"), verifyLicense);
router.post("/:id/stock", protect, restrictTo("pharmacy_owner", "admin"), upsertStock);

module.exports = router;
