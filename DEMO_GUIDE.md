# Demonstration Guide

1. Home: confirm the report-aligned hero wording, six services, featured products, arrivals, newsletter and footer.
2. Shop: search “Linen”; filter a category and maximum price; open a product, choose a size and add it to the bag.
3. Cart: increase/decrease quantity and see the server-calculated totals.
4. Checkout: sign in or register. Use simulated payment; check “Simulate a payment failure” to prove that no order or stock change occurs, then uncheck it to create a demonstration order. Cash on Delivery also works.
5. Account: inspect the order, payment record and status tracker. Cancel only a pending/processing unpaid order to restore stock.
6. Administration: create an admin with `npm run admin`; sign in and open `/admin`. Add/edit a product, upload a JPEG/PNG/WebP, set a discount, change stock, disable it, and inspect data-driven analytics.
7. AI Recommendations: without a key, rule-based low-stock and slow-moving suggestions appear. Adding `GROQ_API_KEY` changes only the written advisory summary; it never performs writes.

Razorpay appears only when valid `rzp_test_` credentials are set. Use its test-mode checkout only; the application rejects live key IDs.
