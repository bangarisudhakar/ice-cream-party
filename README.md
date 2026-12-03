# Scoop & Celebrate — Advanced Next.js Ice Cream Party Platform

A full-stack application built with Next.js 15 App Router, React 19, MongoDB, Mongoose, secure password hashing and signed HTTP-only sessions.

## Features
- Existing ice cream party planner UI, flavor builder and quantity calculator
- Delivery booking and server-side price calculation
- MongoDB persistence for customers and orders
- Registration and login APIs with bcrypt password hashing
- Signed, HTTP-only, seven-day session cookie
- Customer order history and order detail pages
- Admin dashboard with order status management through a Server Action
- Next.js App Router, Server and Client Components, dynamic routes, Route Handlers
- Loading and error UI, SEO metadata and protected admin route

## Requirements
- Node.js 20 LTS recommended
- npm
- MongoDB Atlas database or local MongoDB server

## Setup
1. Open the project root (the folder containing `package.json`) in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local`.
4. Fill in `MONGODB_URI` with your MongoDB connection string.
5. Set `AUTH_SECRET` to a random secret of at least 32 characters.
6. Set `ADMIN_EMAIL` to the email address that should receive admin access when registering.
7. Start the app:
   ```bash
   npm run dev
   ```
8. Open http://localhost:3000.

## Admin setup
Register using the exact email configured in `ADMIN_EMAIL`. That account receives the admin role. Do not expose `.env.local` or commit it to Git.

## Main routes
- `/` Home
- `/flavors` Flavors
- `/builder` Party builder
- `/calculator` Quantity calculator
- `/delivery` Delivery booking
- `/invoice` Invoice
- `/login` Login
- `/register` Registration
- `/my-orders` Customer order history
- `/orders/[id]` Dynamic order details
- `/admin` Admin order dashboard (admin only)

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/orders`
- `GET /api/orders` (admin only)
- `GET /api/orders/[id]`
- `GET /api/my-orders`

## Important notes
- MongoDB is required for registration and order persistence. Configure `.env.local` before testing those features.
- Payment processing, email/SMS notifications, inventory management and live courier integration are not included.
- Admin access is assigned only when a new registration email matches `ADMIN_EMAIL`.
