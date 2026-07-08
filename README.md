# Loam — MERN Stack E-Commerce

A full-stack e-commerce demo built with **MongoDB, Express, React, and Node.js**.

**Live features:**
- Product listings with search and category filters
- Product details page with quantity selector and stock tracking
- Shopping cart (persisted in the browser, works without logging in)
- User registration / login with JWT-based authentication
- Checkout flow that creates a real order and reduces product stock
- Order history and order detail pages
- A small admin-capable API (add/edit/delete products, view all orders) for future extension

## Tech stack

| Layer     | Tech |
|-----------|------|
| Frontend  | React 18, React Router, Vite, Axios |
| Backend   | Node.js, Express |
| Database  | MongoDB (Mongoose) |
| Auth      | JSON Web Tokens (JWT), bcrypt password hashing |

## Project structure

```
ecommerce-mern/
├── backend/
│   ├── config/db.js
│   ├── models/          # User, Product, Order
│   ├── controllers/     # request handlers
│   ├── routes/          # /api/auth, /api/products, /api/orders
│   ├── middleware/       # auth + error handling
│   ├── seed/seedProducts.js
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/     # AuthContext, CartContext
        ├── components/  # Navbar, ProductCard, PrivateRoute
        └── pages/        # Home, ProductDetails, Cart, Login, Register, Checkout, Orders, OrderDetails
```

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A MongoDB database — either:
  - **Local**: install MongoDB Community Server and run it, or
  - **Free cloud option**: create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and copy its connection string

## 2. Setup

```bash
# from the project root
cd ecommerce-mern

# install dependencies for both apps
npm run install:all
```

### Configure the backend

```bash
cd backend
cp .env.example .env
```

Open `.env` and fill in:
- `MONGO_URI` — your local or Atlas connection string
- `JWT_SECRET` — any long random string (e.g. generate one with `openssl rand -base64 32`)

### Configure the frontend

```bash
cd ../frontend
cp .env.example .env
```

The default `VITE_API_URL=http://localhost:5000/api` works for local development as-is.

## 3. Seed sample products (optional but recommended)

```bash
cd backend
npm run seed
```

This adds 6 sample products so the shop isn't empty. Run `npm run seed:destroy` to clear them.

## 4. Run it locally

Open two terminals:

```bash
# terminal 1 — backend, http://localhost:5000
cd backend
npm run dev
```

```bash
# terminal 2 — frontend, http://localhost:5173
cd frontend
npm run dev
```

Visit **http://localhost:5173** — register an account, browse products, add to cart, and check out.

### Making yourself an admin (optional)

The seed script and register form only create regular users. To unlock the admin-only
product routes (`POST/PUT/DELETE /api/products`, `GET /api/orders`), open your database
(MongoDB Compass or Atlas UI) and set `isAdmin: true` on your user document.

## 5. Deploying

This is a standard split-deploy MERN app:

1. **Database**: use MongoDB Atlas (free tier is enough for a portfolio project).
2. **Backend**: deploy the `backend/` folder to a Node host such as Render, Railway, or Fly.io.
   Set the same environment variables from `.env` in that host's dashboard, plus
   `CLIENT_URL` set to your deployed frontend URL (for CORS).
3. **Frontend**: run `npm run build` inside `frontend/` and deploy the generated `dist/` folder
   to a static host like Vercel or Netlify. Set `VITE_API_URL` there to your deployed backend's
   `/api` URL.

Alternatively, `backend/server.js` is already set up to serve a production frontend build if you
place it at `frontend/dist` and deploy both together on a single Node host.

## 6. Pushing to GitHub

```bash
cd ecommerce-mern
git init
git add .
git commit -m "Initial commit: MERN e-commerce app"
git branch -M main
git remote add origin https://github.com/rabiaperveiz/YOUR-REPO-NAME.git
git push -u origin main
```

`.env` files are already excluded via `.gitignore` — never commit real secrets.

## Notes on design decisions

- **Cart is client-side** (localStorage) until checkout, which is the standard e-commerce
  pattern — it lets people shop without an account and only requires login at checkout.
- **Prices are recalculated server-side** at order time from the database, not trusted from
  the client, so a user can't tamper with prices in the browser.
- **Stock is decremented** when an order is placed and checked before checkout succeeds.
