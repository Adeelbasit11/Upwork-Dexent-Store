const express = require("express");
const router = express.Router();
const {
  getDiscounts,
  validateCoupon,
  createDiscount,
  updateDiscount,
  deleteDiscount,
} = require("../controllers/discountController");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/").get(protect, admin, getDiscounts).post(protect, admin, createDiscount);
router.post("/validate", protect, validateCoupon);
router.route("/:id").put(protect, admin, updateDiscount).delete(protect, admin, deleteDiscount);

module.exports = router;
