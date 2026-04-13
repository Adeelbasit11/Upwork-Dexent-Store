const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const User = require("./models/User");
const Product = require("./models/Product");
const Category = require("./models/Category");

const connectDB = require("./config/db");

const categories = [
  { name: "Smartphones", slug: "smartphones", description: "Latest smartphones and mobile devices" },
  { name: "Phone Cases", slug: "phone-cases", description: "Protective cases for all phone models" },
  { name: "Chargers & Cables", slug: "chargers", description: "Fast chargers and durable cables" },
  { name: "Earphones & Headsets", slug: "earphones", description: "Wired and wireless audio accessories" },
  { name: "Screen Protectors", slug: "screen-protectors", description: "Tempered glass and film protectors" },
  { name: "Laptops", slug: "laptops", description: "Laptops and notebooks" },
  { name: "Laptop Bags", slug: "laptop-bags", description: "Backpacks and sleeves for laptops" },
  { name: "Laptop Stands", slug: "laptop-stands", description: "Ergonomic stands and risers" },
  { name: "Power Banks", slug: "power-banks", description: "Portable chargers and power banks" },
  { name: "Smart Watches", slug: "smartwatches", description: "Wearable smart devices" },
  { name: "Tablets", slug: "tablets", description: "Tablets and e-readers" },
  { name: "Speakers", slug: "speakers", description: "Bluetooth and portable speakers" },
];

const img = (seed) => `https://images.unsplash.com/${seed}?w=600&h=600&fit=crop`;

const products = [
  {
    name: "Premium Silicone Case - iPhone 15 Pro",
    price: 1499, originalPrice: 2499,
    image: img("photo-1601784551446-20c9e07cdbdb"),
    images: [img("photo-1601784551446-20c9e07cdbdb"), img("photo-1592899677977-9c10ca588bbd")],
    category: "phone-cases", brand: "Apple",
    description: "Ultra-slim premium silicone case with microfiber lining. Protects against drops and scratches.",
    features: ["MagSafe Compatible", "Drop-tested 6ft", "Microfiber lining", "Precise cutouts"],
    inStock: true, stock: 156, colors: ["Midnight", "Storm Blue", "Guava"], sku: "DX-PC-001", badge: "Best Seller",
  },
  {
    name: "65W GaN Fast Charger USB-C",
    price: 3299, originalPrice: 4999,
    image: img("photo-1583863788434-e58a36330cf0"),
    images: [img("photo-1583863788434-e58a36330cf0")],
    category: "chargers", brand: "Anker",
    description: "Compact 65W GaN charger with dual USB-C ports. Charges laptops, tablets, and phones at full speed.",
    features: ["65W Power Delivery", "Dual USB-C", "GaN Technology", "Foldable Plug"],
    inStock: true, stock: 89, sku: "DX-CH-002", badge: "Hot",
  },
  {
    name: "Wireless Noise Cancelling Earbuds",
    price: 7999, originalPrice: 12999,
    image: img("photo-1590658268037-6bf12f032f55"),
    images: [img("photo-1590658268037-6bf12f032f55")],
    category: "earphones", brand: "Sony",
    description: "Premium wireless earbuds with active noise cancellation and 30-hour battery life.",
    features: ["ANC", "30hr battery", "IPX4 Waterproof", "LDAC support"],
    inStock: true, stock: 45, colors: ["Black", "Silver", "Blue"], sku: "DX-EP-003", badge: "New",
  },
  {
    name: "Tempered Glass Screen Protector - Samsung S24",
    price: 899, originalPrice: 1499,
    image: img("photo-1530319067432-f2a729c03db5"),
    images: [img("photo-1530319067432-f2a729c03db5")],
    category: "screen-protectors", brand: "Samsung",
    description: "9H hardness tempered glass with oleophobic coating. Bubble-free installation.",
    features: ["9H Hardness", "Oleophobic Coating", "Edge-to-edge", "2-Pack"],
    inStock: true, stock: 320, sku: "DX-SP-004",
  },
  {
    name: "Waterproof Laptop Backpack 15.6\"",
    price: 4599, originalPrice: 6999,
    image: img("photo-1553062407-98eeb64c6a62"),
    images: [img("photo-1553062407-98eeb64c6a62")],
    category: "laptop-bags", brand: "Xiaomi",
    description: "Water-resistant laptop backpack with anti-theft pocket and USB charging port.",
    features: ["USB Charging Port", "Anti-theft Pocket", "Waterproof", "Padded Compartment"],
    inStock: true, stock: 67, sku: "DX-LB-005",
  },
  {
    name: "Adjustable Aluminum Laptop Stand",
    price: 2999, originalPrice: 4499,
    image: img("photo-1527864550417-7fd91fc51a46"),
    images: [img("photo-1527864550417-7fd91fc51a46")],
    category: "laptop-stands", brand: "Ugreen",
    description: "Ergonomic aluminum laptop stand with 6 adjustable height levels.",
    features: ["6 Height Levels", "Aluminum Build", "Foldable", "Anti-slip Pads"],
    inStock: true, stock: 34, sku: "DX-LS-006",
  },
  {
    name: "20000mAh Power Bank - Fast Charge",
    price: 5499, originalPrice: 7999,
    image: img("photo-1609091839311-d5365f9ff1c5"),
    images: [img("photo-1609091839311-d5365f9ff1c5")],
    category: "power-banks", brand: "Baseus",
    description: "High-capacity 20000mAh power bank with 22.5W fast charging and LED display.",
    features: ["22.5W Fast Charge", "LED Display", "Triple Output", "Type-C Input"],
    inStock: true, stock: 123, colors: ["Black", "White"], sku: "DX-PB-007", badge: "Popular",
  },
  {
    name: "Smart Watch Series Ultra - AMOLED",
    price: 14999, originalPrice: 22999,
    image: img("photo-1546868871-af0de0ae72be"),
    images: [img("photo-1546868871-af0de0ae72be")],
    category: "smartwatches", brand: "Xiaomi",
    description: "Premium AMOLED smartwatch with GPS, heart rate monitor, and 14-day battery.",
    features: ["AMOLED Display", "GPS Built-in", "Heart Rate Monitor", "14-day Battery"],
    inStock: true, stock: 22, colors: ["Black", "Orange"], sku: "DX-SW-008", badge: "New",
  },
  {
    name: "Braided USB-C to Lightning Cable 2m",
    price: 1199, originalPrice: 1899,
    image: img("photo-1558618666-fcd25c85f82e"),
    images: [img("photo-1558618666-fcd25c85f82e")],
    category: "chargers", brand: "Baseus",
    description: "MFi certified braided cable with 20W fast charging support.",
    features: ["MFi Certified", "20W Fast Charge", "Braided Nylon", "2m Length"],
    inStock: true, stock: 200, sku: "DX-CB-009",
  },
  {
    name: "JBL Tune 770NC Wireless Headphones",
    price: 11999, originalPrice: 16999,
    image: img("photo-1505740420928-5e560c06d30e"),
    images: [img("photo-1505740420928-5e560c06d30e")],
    category: "earphones", brand: "JBL",
    description: "Over-ear wireless headphones with adaptive noise cancelling and 44-hour battery.",
    features: ["Adaptive ANC", "44hr Battery", "Multi-point", "JBL App"],
    inStock: true, stock: 55, colors: ["Black", "Blue", "Purple"], sku: "DX-HP-010", badge: "Best Seller",
  },
  {
    name: "MagSafe Car Mount Holder",
    price: 2199,
    image: img("photo-1558618666-fcd25c85f82e"),
    images: [img("photo-1558618666-fcd25c85f82e")],
    category: "phone-cases", brand: "Baseus",
    description: "Strong magnetic car mount with 360° rotation for MagSafe iPhones.",
    features: ["MagSafe Compatible", "360° Rotation", "One-hand Operation", "Air Vent Clip"],
    inStock: true, stock: 90, sku: "DX-CM-011",
  },
  {
    name: "Privacy Screen Protector - MacBook Pro 14\"",
    price: 2499,
    image: img("photo-1530319067432-f2a729c03db5"),
    images: [img("photo-1530319067432-f2a729c03db5")],
    category: "screen-protectors", brand: "Apple",
    description: "Anti-spy privacy filter for MacBook Pro 14\". Easy magnetic installation.",
    features: ["Privacy Filter", "Magnetic Install", "Anti-glare", "Removable"],
    inStock: false, stock: 0, sku: "DX-SP-012",
  },
];

const seedDB = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();

    console.log("Cleared existing data");

    // Create admin user (model pre-save hook handles hashing)
    await User.create({
      name: "Admin",
      email: "admin@dexent.pk",
      password: "admin123",
      role: "admin",
    });

    // Create test user
    await User.create({
      name: "Test User",
      email: "user@dexent.pk",
      password: "user123",
      role: "user",
    });

    console.log("Users seeded");

    // Create categories
    await Category.insertMany(categories);
    console.log("Categories seeded");

    // Create products
    await Product.insertMany(products);
    console.log("Products seeded");

    console.log("\n✅ Database seeded successfully!");
    console.log("   Admin: admin@dexent.pk / admin123");
    console.log("   User:  user@dexent.pk  / user123\n");

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDB();
