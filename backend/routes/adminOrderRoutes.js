const express = require("express");
const router = express.Router();
const { getAllOrders, updateOrderStatus } = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/").get(protect, admin, getAllOrders);
router.route("/:id").put(protect, admin, updateOrderStatus);

module.exports = router;
