# ATELIER — AI-Powered E-Commerce Management System

A report-aligned, full-stack fashion e-commerce demonstration. It uses vanilla HTML/CSS/JavaScript, Bootstrap, Three.js, GSAP, Express and MongoDB. It is a demonstration store: no real products are sold and no real money is accepted.

## What works

- Product catalog seeded with 12 fashion products; search, category, price and sort filters; product details, zoom and recommendations.
- Registration, sign-in/out, profile, persistent cart, secure checkout, order history/status and server-calculated totals.
- Cash-on-delivery, simulated success/failure, and optional Razorpay **test** checkout with server-side signature and capture validation.
- Role-protected administration: products, image uploads, categories, inventory, customers, orders, payments, discounts, data-backed charts and advisory recommendations.
- Security: bcrypt, short-lived JWT in an HttpOnly SameSite cookie, authorization checks, origin checks, Zod validation, Helmet, rate limits, upload re-encoding and safe errors.
- Accessible responsive UI, reduced-motion support and a non-WebGL fallback for the decorative Three.js shopping bag.

## Start locally

Requires Node 22+ and internet access once for the first local MongoDB binary download.

```bash
cd ai-commerce
npm install
npm run dev
```

Open [http://localhost:3005](http://localhost:3005). The first run creates an ignored, persistent local replica set in `.data/db` and seeds the catalog. Stop it with `Ctrl+C`; data remains for the next `npm run dev`.

`npm run dev` is local only. For an Atlas/Render deployment, use `npm start` with the environment in `.env.example`.

## Test

```bash
npm test
node tests/browser.mjs
```

The browser test uses private local demo accounts generated in `.data/demo-credentials.json`; it never prints or commits them. Screenshots are saved in `screenshots/`.

## Create an administrator

Create an admin only after configuring the desired local/Atlas MongoDB URI. The password is read from the environment and never written to a file or printed.

```bash
export MONGODB_URI='mongodb://127.0.0.1:27025/atelier?replicaSet=atelier'
export ADMIN_EMAIL='admin@example.com'
export ADMIN_PASSWORD='use-a-unique-10-character-minimum-password'
npm run admin
```

## Documentation

Read [STARTUP_GUIDE.md](STARTUP_GUIDE.md), [DEMO_GUIDE.md](DEMO_GUIDE.md), [REPORT_ALIGNMENT.md](REPORT_ALIGNMENT.md), [TEST_REPORT.md](TEST_REPORT.md), and [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md). The report PDF and its extracted data are never served or included in deployment.
