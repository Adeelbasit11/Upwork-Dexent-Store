const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: "Cannot delete your own account" });
    }

    // Prevent deleting other admins
    if (user.role === "admin") {
      return res.status(400).json({ success: false, message: "Cannot delete an admin user" });
    }

    await user.deleteOne();
    res.json({ success: true, message: "User removed" });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboard = async (req, res) => {
  try {
    const Category = require("../models/Category");

    // Total counts
    const [totalUsers, totalOrders, totalProducts, totalCategories] =
      await Promise.all([
        User.countDocuments(),
        Order.countDocuments(),
        Product.countDocuments(),
        Category.countDocuments(),
      ]);

    // Total revenue (sum of paid orders)
    const revenueResult = await Order.aggregate([
      { $match: { paymentStatus: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } },
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // Pending revenue (unpaid orders excluding cancelled)
    const pendingRevenueResult = await Order.aggregate([
      { $match: { paymentStatus: "pending", orderStatus: { $ne: "cancelled" } } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]);
    const pendingRevenue = pendingRevenueResult.length > 0 ? pendingRevenueResult[0].total : 0;

    // Order status breakdown
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$orderStatus", count: { $sum: 1 } } },
    ]);

    // Payment status breakdown
    const ordersByPayment = await Order.aggregate([
      { $group: { _id: "$paymentStatus", count: { $sum: 1 } } },
    ]);

    // Revenue over last 30 days (daily)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const revenueOverTime = await Order.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          revenue: { $sum: "$totalPrice" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Fill in missing days with zero values
    const revenueChart = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const found = revenueOverTime.find((r) => r._id === dateStr);
      revenueChart.push({
        date: dateStr,
        revenue: found ? found.revenue : 0,
        orders: found ? found.orders : 0,
      });
    }

    // Orders over last 7 days (daily) for a weekly chart
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weeklyOrders = await Order.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            status: "$orderStatus",
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.date": 1 } },
    ]);

    const weekDays = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });
      const dayData = { date: dateStr, day: dayLabel, total: 0, delivered: 0, pending: 0, cancelled: 0 };
      weeklyOrders.forEach((w) => {
        if (w._id.date === dateStr) {
          dayData.total += w.count;
          if (w._id.status === "delivered") dayData.delivered += w.count;
          else if (w._id.status === "cancelled") dayData.cancelled += w.count;
          else dayData.pending += w.count;
        }
      });
      weekDays.push(dayData);
    }

    // Category-wise product count
    const categoryBreakdown = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    // Category-wise revenue
    const categoryRevenue = await Order.aggregate([
      { $unwind: "$orderItems" },
      {
        $group: {
          _id: "$orderItems.name",
          revenue: { $sum: { $multiply: ["$orderItems.price", "$orderItems.quantity"] } },
          sold: { $sum: "$orderItems.quantity" },
        },
      },
      { $sort: { revenue: -1 } },
      { $limit: 8 },
    ]);

    // Top 5 products by number of times ordered
    const topProducts = await Order.aggregate([
      { $unwind: "$orderItems" },
      {
        $group: {
          _id: "$orderItems.product",
          name: { $first: "$orderItems.name" },
          image: { $first: "$orderItems.image" },
          totalSold: { $sum: "$orderItems.quantity" },
          totalRevenue: { $sum: { $multiply: ["$orderItems.price", "$orderItems.quantity"] } },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
    ]);

    // Low stock products (stock <= 5)
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } })
      .sort({ stock: 1 })
      .limit(5)
      .select("name stock image images category");

    // Recent 10 orders
    const recentOrders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(10)
      .select("totalPrice orderStatus paymentStatus paymentMethod createdAt");

    // New users this month
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const newUsersThisMonth = await User.countDocuments({ createdAt: { $gte: startOfMonth } });

    // Orders this month
    const ordersThisMonth = await Order.countDocuments({ createdAt: { $gte: startOfMonth } });

    // Revenue this month
    const monthRevenueResult = await Order.aggregate([
      { $match: { paymentStatus: "paid", createdAt: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]);
    const revenueThisMonth = monthRevenueResult.length > 0 ? monthRevenueResult[0].total : 0;

    res.json({
      success: true,
      data: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalCategories,
        totalRevenue,
        pendingRevenue,
        ordersByStatus,
        ordersByPayment,
        revenueChart,
        weeklyOrders: weekDays,
        categoryBreakdown,
        categoryRevenue,
        topProducts,
        lowStockProducts,
        recentOrders,
        newUsersThisMonth,
        ordersThisMonth,
        revenueThisMonth,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getUsers, deleteUser, getDashboard };
