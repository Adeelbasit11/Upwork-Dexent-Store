const mongoose = require("mongoose");

const discountSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Please provide a coupon code"],
      unique: true,
      uppercase: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["percentage", "fixed"],
      required: [true, "Please provide discount type"],
    },
    value: {
      type: Number,
      required: [true, "Please provide discount value"],
      min: [0, "Value cannot be negative"],
    },
    minOrder: {
      type: Number,
      default: 0,
      min: [0, "Minimum order cannot be negative"],
    },
    usageLimit: {
      type: Number,
      default: 100,
    },
    used: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
    },
    expiry: {
      type: Date,
      required: [true, "Please provide an expiry date"],
    },
  },
  { timestamps: true }
);

// Virtual to check if expired
discountSchema.virtual("isExpired").get(function () {
  return this.expiry < new Date() || this.used >= this.usageLimit;
});

discountSchema.set("toJSON", { virtuals: true });
discountSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Discount", discountSchema);
