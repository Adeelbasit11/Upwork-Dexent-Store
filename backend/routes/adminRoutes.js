const express = require("express");
const router = express.Router();
const { getUsers, deleteUser, getDashboard } = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/dashboard").get(protect, admin, getDashboard);
router.route("/users").get(protect, admin, getUsers);
router.route("/users/:id").delete(protect, admin, deleteUser);

module.exports = router;
