const express = require("express");
const { searchMedicines, getMedicineById, createMedicine } = require("../controllers/catalogController");
const { protect, restrictTo } = require("../middleware/auth");

const router = express.Router();

router.get("/search", searchMedicines);
router.get("/:id", getMedicineById);
router.post("/", protect, restrictTo("admin", "pharmacy_owner"), createMedicine);

module.exports = router;
