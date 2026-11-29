# Scoop & Celebrate — Ice Cream Party Order Platform

A complete frontend mini-project built with Next.js App Router, React, JavaScript and CSS.

## Features
- Flavor catalogue
- Multi-flavor and toppings selection
- Guest and scoop quantity calculator
- Automatic estimated pricing in INR
- Delivery booking form and validation
- Persistent order details using localStorage
- Printable invoice / Save as PDF
- Responsive premium design

## Requirements
- Node.js 18.18 or later (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm start
```

## Pages
- `/` Home
- `/flavors` Flavors
- `/builder` Flavor builder
- `/calculator` Quantity calculator
- `/delivery` Delivery booking
- `/invoice` Invoice

## Pricing logic
The app uses the average price of selected flavors plus the sum of selected topping prices as an estimated per-scoop rate. It multiplies this by total scoops. Delivery is estimated at ₹150, or free for an estimated subtotal of ₹5,000 or more. These are demo values and can be changed in `lib/order.js`.

## Important project limitations
This is a frontend demonstration. localStorage stores data only in the current browser. There is no real database, authentication, payment gateway, email/SMS notification, inventory system, or live delivery integration. The invoice is an estimate, not a tax invoice.
