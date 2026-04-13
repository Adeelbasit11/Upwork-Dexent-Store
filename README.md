# Dexent Store — MERN E-Commerce Platform

Full-stack e-commerce application built with **MongoDB**, **Express**, **React** (TypeScript), and **Node.js**.

---

## 📁 Project Structure

```
Dexent Store/
├── backend/          # Express API server
│   ├── config/       # Database connection
│   ├── controllers/  # Route handlers
│   ├── middleware/    # Auth, error handling
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── seeder.js     # Database seed script
│   └── server.js     # Entry point
├── dexent-hub/       # React + Vite frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── contexts/     # React contexts (Auth, Cart, Wishlist)
│   │   ├── pages/        # Page components (incl. admin/)
│   │   ├── services/     # API service layer (axios)
│   │   └── data/         # Type definitions
│   └── ...
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** v18+
- **MongoDB** (local or Atlas connection string)
- **npm** or **yarn**

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../dexent-hub
npm install
```

### 2. Environment Variables

**Backend** — copy `backend/.env.example` → `backend/.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/dexent-store
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=sk_test_your_stripe_key
CLIENT_URL=http://localhost:5173
```

**Frontend** — copy `dexent-hub/.env.example` → `dexent-hub/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the Database (optional)

```bash
cd backend
npm run seed
```

This creates:
- **Admin account**: `admin@dexent.pk` / `admin123`
- **User account**: `user@dexent.pk` / `user123`
- 12 sample products and 8 categories

### 4. Run the Project

Open **two terminals**:

```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 5173)
cd dexent-hub
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Private | Get current user |
| PUT | `/api/auth/profile` | Private | Update profile |

### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/products` | Public | List products (with filters, pagination) |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/products/:id/reviews` | Private | Create review |

### Cart
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/cart` | Private | Get user cart |
| POST | `/api/cart` | Private | Add item to cart |
| PUT | `/api/cart/:itemId` | Private | Update item quantity |
| DELETE | `/api/cart/:itemId` | Private | Remove item |
| DELETE | `/api/cart` | Private | Clear cart |

### Orders
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/orders` | Private | Create order |
| GET | `/api/orders/mine` | Private | Get user orders |
| GET | `/api/orders/:id` | Private | Get order by ID |

### Categories
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/categories` | Public | List categories |
| POST | `/api/categories` | Admin | Create category |
| PUT | `/api/categories/:id` | Admin | Update category |
| DELETE | `/api/categories/:id` | Admin | Delete category |

### Discounts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/discounts` | Admin | List all coupons |
| POST | `/api/discounts` | Admin | Create coupon |
| POST | `/api/discounts/validate` | Private | Validate coupon code |
| PUT | `/api/discounts/:id` | Admin | Update coupon |
| DELETE | `/api/discounts/:id` | Admin | Delete coupon |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/dashboard` | Admin | Dashboard stats |
| GET | `/api/admin/users` | Admin | List all users |
| DELETE | `/api/admin/users/:id` | Admin | Delete user |
| GET | `/api/admin/orders` | Admin | List all orders |
| PUT | `/api/admin/orders/:id` | Admin | Update order status |

---

## 🛡️ Security Features

- **Helmet** — secure HTTP headers
- **Rate Limiting** — 100 req/15min (API), 20 req/15min (auth)
- **MongoDB Sanitization** — prevents NoSQL injection
- **CORS** — whitelist-based origin validation
- **JWT Auth** — token-based authentication with 401 auto-logout
- **Bcrypt** — password hashing with salted rounds
- **Body Size Limit** — 10MB max payload

---

## 🏗️ Production Build

### Frontend

```bash
cd dexent-hub
npm run build        # outputs to dist/
npm run preview      # preview production build locally
```

### Backend

```bash
cd backend
NODE_ENV=production npm start
```

Set `CLIENT_URL` in `.env` to your deployed frontend URL.

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS, shadcn/ui, React Router, Axios |
| Backend | Node.js, Express 5, Mongoose, JWT, Bcrypt, Stripe |
| Database | MongoDB |
| Security | Helmet, express-rate-limit, express-mongo-sanitize, compression |

---

## 📝 Notes

- Guest users have a **localStorage-based cart** that merges with the backend cart on login.
- Admin pages are protected and only accessible to users with `role: "admin"`.
- The frontend falls back to `http://localhost:5000/api` if `VITE_API_URL` is not set.
- Stripe payment integration is wired but requires a valid Stripe secret key for processing.
