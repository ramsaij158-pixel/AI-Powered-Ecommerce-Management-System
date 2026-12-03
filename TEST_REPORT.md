# Test Report — 2026-12-03

## Latest owner workflow

PASS: Administrator sign-in; image upload; new product published at ₹1,000 with 20% discount and stock 100; new customer registration confirmation; product search; two-unit bag subtotal ₹1,600; simulated UPI checkout; order confirmation; order shown to admin; stock 98; analytics visible; status advanced from Pending to Confirmed.

| Check | Result | Evidence |
| --- | --- | --- |
| PDF/report structure | PASS | Full PDF read; Figures 9/10 rendered and inspected; report mapping documented. |
| API suite | PASS | 15/15 tests: authentication, hash/cookie behavior, validation, catalog, authorization, cart, simulated failure, idempotency, cancellation/stock rollback, fulfillment sequencing, concurrent oversell, CRUD, uploads, analytics, advisory behavior, persistence, SEO/private-file exposure. |
| Desktop storefront | PASS | `screenshots/home-desktop.png`; images, hero WebGL canvas, services, catalog, newsletter and footer present. |
| Customer browser flow | PASS | Register/login, search, product selection, cart adjustment, failure then success checkout, account/order history. |
| Administrator browser flow | PASS | Role denial for customer; administrator sections; product upload/edit/discount/disable reflected on storefront; `screenshots/admin-desktop.png`. |
| Mobile and reduced motion | PASS | 390px browser check across Home, Shop, About, Blog, Contact and Account: no horizontal overflow. |
| Three.js fallback | PASS | WebGL-disabled browser check retained a functional homepage; `screenshots/home-fallback.png`. |
| Browser errors/broken resources | PASS | No page exceptions and no failing browser resource responses in the recorded suite. |
| Dependency audit | PASS | `npm audit --omit=dev`: 0 vulnerabilities. |
| Local persistence | PASS | API test reconnects MongoDB and confirms saved records; development database is disk-backed. |
| Razorpay end-to-end | NOT TESTED | No test credentials provided; configuration and server verification path are implemented. |
| Groq live response | NOT TESTED | No API key provided; rule-based fallback and no-write guarantee were tested. |
| Atlas/Render/HTTPS | NOT TESTED | User requested local completion before configuring external accounts. |
| Google Search Console/indexing | NOT TESTED | Needs public verified domain/account; prepared only. |

Captured artifacts: `home-desktop.png`, `home-mobile.png`, `home-fallback.png`, `cart-desktop.png`, `checkout-desktop.png`, `orders-desktop.png`, and `admin-desktop.png` in `screenshots/`.
