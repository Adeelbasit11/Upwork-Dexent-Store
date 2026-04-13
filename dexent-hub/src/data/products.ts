export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  brand: string;
  description: string;
  features: string[];
  inStock: boolean;
  stockCount: number;
  colors?: string[];
  sku: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: CartItem[];
  trackingNumber?: string;
}

export const categories = [
  { id: "phone-cases", name: "Phone Cases", count: 145 },
  { id: "chargers", name: "Chargers & Cables", count: 89 },
  { id: "earphones", name: "Earphones & Headsets", count: 67 },
  { id: "screen-protectors", name: "Screen Protectors", count: 112 },
  { id: "laptop-bags", name: "Laptop Bags", count: 54 },
  { id: "laptop-stands", name: "Laptop Stands", count: 38 },
  { id: "power-banks", name: "Power Banks", count: 76 },
  { id: "smartwatches", name: "Smart Watches", count: 43 },
];

export const brands = ["Apple", "Samsung", "Anker", "Baseus", "JBL", "Sony", "Xiaomi", "Ugreen"];

const img = (seed: string) => `https://images.unsplash.com/${seed}?w=600&h=600&fit=crop`;

export const products: Product[] = [
  {
    id: "1", name: "Premium Silicone Case – iPhone 15 Pro", price: 1499, originalPrice: 2499,
    image: img("photo-1601784551446-20c9e07cdbdb"), images: [img("photo-1601784551446-20c9e07cdbdb"), img("photo-1592899677977-9c10ca588bbd")],
    rating: 4.5, reviews: 234, badge: "Best Seller", category: "phone-cases", brand: "Apple",
    description: "Ultra-slim premium silicone case with microfiber lining. Protects against drops and scratches while maintaining a sleek profile.", features: ["MagSafe Compatible", "Drop-tested 6ft", "Microfiber lining", "Precise cutouts"], inStock: true, stockCount: 156, colors: ["Midnight", "Storm Blue", "Guava"], sku: "DX-PC-001"
  },
  {
    id: "2", name: "65W GaN Fast Charger USB-C", price: 3299, originalPrice: 4999,
    image: img("photo-1583863788434-e58a36330cf0"), images: [img("photo-1583863788434-e58a36330cf0")],
    rating: 4.8, reviews: 512, badge: "Hot", category: "chargers", brand: "Anker",
    description: "Compact 65W GaN charger with dual USB-C ports. Charges laptops, tablets, and phones at full speed.", features: ["65W Power Delivery", "Dual USB-C", "GaN Technology", "Foldable Plug"], inStock: true, stockCount: 89, sku: "DX-CH-002"
  },
  {
    id: "3", name: "Wireless Noise Cancelling Earbuds", price: 7999, originalPrice: 12999,
    image: img("photo-1590658268037-6bf12f032f55"), images: [img("photo-1590658268037-6bf12f032f55")],
    rating: 4.6, reviews: 189, badge: "New", category: "earphones", brand: "Sony",
    description: "Premium wireless earbuds with active noise cancellation and 30-hour battery life.", features: ["ANC", "30hr battery", "IPX4 Waterproof", "LDAC support"], inStock: true, stockCount: 45, colors: ["Black", "Silver", "Blue"], sku: "DX-EP-003"
  },
  {
    id: "4", name: "Tempered Glass Screen Protector – Samsung S24", price: 899, originalPrice: 1499,
    image: img("photo-1530319067432-f2a729c03db5"), images: [img("photo-1530319067432-f2a729c03db5")],
    rating: 4.3, reviews: 876, category: "screen-protectors", brand: "Samsung",
    description: "9H hardness tempered glass with oleophobic coating. Bubble-free installation.", features: ["9H Hardness", "Oleophobic Coating", "Edge-to-edge", "2-Pack"], inStock: true, stockCount: 320, sku: "DX-SP-004"
  },
  {
    id: "5", name: "Waterproof Laptop Backpack 15.6\"", price: 4599, originalPrice: 6999,
    image: img("photo-1553062407-98eeb64c6a62"), images: [img("photo-1553062407-98eeb64c6a62")],
    rating: 4.7, reviews: 145, category: "laptop-bags", brand: "Xiaomi",
    description: "Water-resistant laptop backpack with anti-theft pocket and USB charging port.", features: ["USB Charging Port", "Anti-theft Pocket", "Waterproof", "Padded Compartment"], inStock: true, stockCount: 67, sku: "DX-LB-005"
  },
  {
    id: "6", name: "Adjustable Aluminum Laptop Stand", price: 2999, originalPrice: 4499,
    image: img("photo-1527864550417-7fd91fc51a46"), images: [img("photo-1527864550417-7fd91fc51a46")],
    rating: 4.4, reviews: 98, category: "laptop-stands", brand: "Ugreen",
    description: "Ergonomic aluminum laptop stand with 6 adjustable height levels.", features: ["6 Height Levels", "Aluminum Build", "Foldable", "Anti-slip Pads"], inStock: true, stockCount: 34, sku: "DX-LS-006"
  },
  {
    id: "7", name: "20000mAh Power Bank – Fast Charge", price: 5499, originalPrice: 7999,
    image: img("photo-1609091839311-d5365f9ff1c5"), images: [img("photo-1609091839311-d5365f9ff1c5")],
    rating: 4.5, reviews: 267, badge: "Popular", category: "power-banks", brand: "Baseus",
    description: "High-capacity 20000mAh power bank with 22.5W fast charging and LED display.", features: ["22.5W Fast Charge", "LED Display", "Triple Output", "Type-C Input"], inStock: true, stockCount: 123, colors: ["Black", "White"], sku: "DX-PB-007"
  },
  {
    id: "8", name: "Smart Watch Series Ultra – AMOLED", price: 14999, originalPrice: 22999,
    image: img("photo-1546868871-af0de0ae72be"), images: [img("photo-1546868871-af0de0ae72be")],
    rating: 4.2, reviews: 56, badge: "New", category: "smartwatches", brand: "Xiaomi",
    description: "Premium AMOLED smartwatch with GPS, heart rate monitor, and 14-day battery.", features: ["AMOLED Display", "GPS Built-in", "Heart Rate Monitor", "14-day Battery"], inStock: true, stockCount: 22, colors: ["Black", "Orange"], sku: "DX-SW-008"
  },
  {
    id: "9", name: "Braided USB-C to Lightning Cable 2m", price: 1199, originalPrice: 1899,
    image: img("photo-1558618666-fcd25c85f82e"), images: [img("photo-1558618666-fcd25c85f82e")],
    rating: 4.6, reviews: 432, category: "chargers", brand: "Baseus",
    description: "MFi certified braided cable with 20W fast charging support.", features: ["MFi Certified", "20W Fast Charge", "Braided Nylon", "2m Length"], inStock: true, stockCount: 200, sku: "DX-CB-009"
  },
  {
    id: "10", name: "JBL Tune 770NC Wireless Headphones", price: 11999, originalPrice: 16999,
    image: img("photo-1505740420928-5e560c06d30e"), images: [img("photo-1505740420928-5e560c06d30e")],
    rating: 4.7, reviews: 312, badge: "Best Seller", category: "earphones", brand: "JBL",
    description: "Over-ear wireless headphones with adaptive noise cancelling and 44-hour battery.", features: ["Adaptive ANC", "44hr Battery", "Multi-point", "JBL App"], inStock: true, stockCount: 55, colors: ["Black", "Blue", "Purple"], sku: "DX-HP-010"
  },
  {
    id: "11", name: "MagSafe Car Mount Holder", price: 2199,
    image: img("photo-1558618666-fcd25c85f82e"), images: [img("photo-1558618666-fcd25c85f82e")],
    rating: 4.1, reviews: 78, category: "phone-cases", brand: "Baseus",
    description: "Strong magnetic car mount with 360° rotation for MagSafe iPhones.", features: ["MagSafe Compatible", "360° Rotation", "One-hand Operation", "Air Vent Clip"], inStock: true, stockCount: 90, sku: "DX-CM-011"
  },
  {
    id: "12", name: "Privacy Screen Protector – MacBook Pro 14\"", price: 2499,
    image: img("photo-1530319067432-f2a729c03db5"), images: [img("photo-1530319067432-f2a729c03db5")],
    rating: 4.0, reviews: 34, category: "screen-protectors", brand: "Apple",
    description: "Anti-spy privacy filter for MacBook Pro 14\". Easy magnetic installation.", features: ["Privacy Filter", "Magnetic Install", "Anti-glare", "Removable"], inStock: false, stockCount: 0, sku: "DX-SP-012"
  },
];

export const sampleOrders: Order[] = [
  {
    id: "DX-ORD-2024-001", date: "2024-03-15", status: "delivered", total: 8498,
    items: [{ ...products[0], quantity: 2, selectedColor: "Midnight" }, { ...products[3], quantity: 1 }],
    trackingNumber: "TCS-987654321"
  },
  {
    id: "DX-ORD-2024-002", date: "2024-03-20", status: "shipped", total: 7999,
    items: [{ ...products[2], quantity: 1, selectedColor: "Black" }],
    trackingNumber: "TCS-123456789"
  },
  {
    id: "DX-ORD-2024-003", date: "2024-03-25", status: "processing", total: 14999,
    items: [{ ...products[7], quantity: 1, selectedColor: "Black" }]
  },
];
