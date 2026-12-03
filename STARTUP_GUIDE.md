# Startup Guide

1. In a terminal, run `cd ai-commerce && npm install && npm run dev`.
2. Visit `http://localhost:3005`.
3. To make a lasting administrator, set `MONGODB_URI`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm run admin` as described in the README.
4. Stop the local stack using `Ctrl+C`. Start it again using `npm run dev`; the catalog, accounts, orders and MongoDB-backed uploaded images persist in `.data/db`.

Administrator setup: set `MONGODB_URI`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm run admin`. Sign in at `http://localhost:3005/account`, then open `http://localhost:3005/admin`. In Products, select **Add product**, upload a JPEG/PNG/WebP image, complete the form, and save. Published products appear in Shop immediately.

Checkout offers Cash on Delivery, Simulated UPI, and Simulated debit/credit card. These simulations collect no banking details and charge no money. Razorpay appears only when test credentials are configured.

For a fresh local data set, delete only the `ai-commerce/.data/db` folder while the server is stopped. This removes local demonstration data and is not required for normal use.

Do not use `npm run dev` in production. Copy `.env.example` to `.env`, set `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production` and `SITE_URL`, then use `npm start`.
