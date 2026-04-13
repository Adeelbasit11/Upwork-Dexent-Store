const Discount = require("../models/Discount");

// @desc    Get all discounts
// @route   GET /api/discounts
// @access  Private/Admin
const getDiscounts = async (req, res) => {
  try {
    const discounts = await Discount.find().sort("-createdAt");
    res.json({ success: true, data: discounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Validate a coupon code
// @route   POST /api/discounts/validate
// @access  Private
const validateCoupon = async (req, res) => {
  try {
    const { code, orderTotal } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: "Please provide a coupon code" });
    }

    const discount = await Discount.findOne({ code: code.toUpperCase(), active: true });

    if (!discount) {
      return res.status(404).json({ success: false, message: "Invalid coupon code" });
    }

    if (discount.expiry < new Date()) {
      return res.status(400).json({ success: false, message: "This coupon has expired" });
    }

    if (discount.used >= discount.usageLimit) {
      return res.status(400).json({ success: false, message: "This coupon has reached its usage limit" });
    }

    if (orderTotal && orderTotal < discount.minOrder) {
      return res.status(400).json({
        success: false,
        message: `Minimum order of PKR ${discount.minOrder} required for this coupon`,
      });
    }

    let discountAmount = 0;
    if (discount.type === "percentage") {
      discountAmount = orderTotal ? Math.round((orderTotal * discount.value) / 100) : 0;
    } else {
      discountAmount = discount.value;
    }

    res.json({
      success: true,
      data: {
        code: discount.code,
        type: discount.type,
        value: discount.value,
        discountAmount,
        minOrder: discount.minOrder,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a discount
// @route   POST /api/discounts
// @access  Private/Admin
const createDiscount = async (req, res) => {
  try {
    const { code, type, value, minOrder, usageLimit, expiry } = req.body;

    if (!code || !type || value === undefined || !expiry) {
      return res.status(400).json({
        success: false,
        message: "Please provide code, type, value, and expiry",
      });
    }

    const existing = await Discount.findOne({ code: code.toUpperCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: "Coupon code already exists" });
    }

    const discount = await Discount.create({
      code: code.toUpperCase(),
      type,
      value,
      minOrder: minOrder || 0,
      usageLimit: usageLimit || 100,
      expiry,
    });

    res.status(201).json({ success: true, data: discount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a discount
// @route   PUT /api/discounts/:id
// @access  Private/Admin
const updateDiscount = async (req, res) => {
  try {
    const discount = await Discount.findById(req.params.id);
    if (!discount) {
      return res.status(404).json({ success: false, message: "Discount not found" });
    }

    const { code, type, value, minOrder, usageLimit, active, expiry } = req.body;
    if (code !== undefined) discount.code = code.toUpperCase();
    if (type !== undefined) discount.type = type;
    if (value !== undefined) discount.value = value;
    if (minOrder !== undefined) discount.minOrder = minOrder;
    if (usageLimit !== undefined) discount.usageLimit = usageLimit;
    if (active !== undefined) discount.active = active;
    if (expiry !== undefined) discount.expiry = expiry;

    const updated = await discount.save();
    res.json({ success: true, data: updated });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid discount ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a discount
// @route   DELETE /api/discounts/:id
// @access  Private/Admin
const deleteDiscount = async (req, res) => {
  try {
    const discount = await Discount.findById(req.params.id);
    if (!discount) {
      return res.status(404).json({ success: false, message: "Discount not found" });
    }

    await discount.deleteOne();
    res.json({ success: true, message: "Discount removed" });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid discount ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDiscounts, validateCoupon, createDiscount, updateDiscount, deleteDiscount };
