const express = require("express");
const {
  placeOrder,
  updateOrderStatus,
  getOrder,
  getMyOrders,
  reviewPrescription,
  getSlaReport,
} = require("../controllers/orderController");
const { protect, restrictTo } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, restrictTo("customer"), placeOrder);
router.get("/mine", protect, restrictTo("customer"), getMyOrders);
router.get("/sla-report", protect, restrictTo("admin"), getSlaReport);
router.get("/:id", protect, getOrder);
router.patch("/:id/status", protect, restrictTo("pharmacy_owner", "rider", "admin"), updateOrderStatus);
router.patch("/:id/rx-review", protect, restrictTo("pharmacy_owner", "admin"), reviewPrescription);

module.exports = router;
