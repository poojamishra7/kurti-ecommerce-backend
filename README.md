# Kurti E‑commerce Backend (Node 18 + TypeScript + Express + MongoDB)

Production-ready scaffold for a Kurti-selling online business.

## Core Features
- Auth (register/login/logout, refresh token via httpOnly cookies, roles: `user`, `admin`)
- Products, Categories, Inventory (sizes, colors, images)
- Cart, Wishlist
- Addresses (multiple shipping addresses)
- Coupons & Discounts
- Orders (COD & Razorpay prepaid), GST handling
- Reviews & Ratings
- File upload (Multer, local folder; swap to S3 later)
- Rate limiting, CORS, Helmet, logging (morgan)
- Swagger API docs
- Jest tests, ESLint, Prettier
- PM2 ecosystem config, Docker compose for MongoDB

## Quick Start
```bash
cp .env.example .env
npm i
npm run dev
# Swagger docs at: http://localhost:4000/api/docs
```

## Build & Run
```bash
npm run build
npm start
```

## Seed
```bash
npm run seed
```

## Docker (MongoDB)
```bash
docker compose up -d
```

## PM2
```bash
pm2 start ecosystem.config.cjs
```

> This is a scaffold. Adjust validation, security, and payment flows before going live.
