const express = require("express");
const router = express.Router();
const { createPaymentIntent, confirmPayment } = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

router.route("/create-intent").post(protect, createPaymentIntent);
router.route("/confirm").post(protect, confirmPayment);

module.exports = router;
