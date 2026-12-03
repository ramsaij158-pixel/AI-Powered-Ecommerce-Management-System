# AI-Powered E-Commerce Management System

New implementation isolated in ai-commerce; previous projects are untouched.

## Report availability
GOATCHAKRI.pdf was supplied after initial inspection. All 43 PDF pages have now been read, and Figures 9/10 (PDF pages 42/43, printed 34/35) were rendered and visually inspected. Full extracted text and private page renders remain in ignored .data/report; they must never be published. The original reference is a wireframe, not a finished photographic website.

Abstract (PDF 5) and Chapter IV (PDF 24–34): HTML/CSS/JS + Express/MongoDB; registration/login/profile; search/category/price filtering; persistent cart; delivery address; simulated payment; order tracking/history; admin product/customer/inventory/order management; real analytics; hashes, validation and protected routes. Methodology: requirements, schema, responsive frontend, REST APIs, tests and deployment.

Appendix (printed 31–35 / PDF 39–43): header/navigation; left hero copy and right image; Trade-in-offer, Super value deals, On all products, Shop Now; six service blocks; four-column featured products; new arrivals; promotional banner source; newsletter and contact footer. Placeholder phone/address and report personal information are not copied into the site.

Recommendations (printed 25 / PDF 33): AI personalization, multiple payment gateways, logistics tracking, email/SMS, verified reviews and cloud hosting. User master prompt selects AI recommendations, test payments and cloud preparation; logistics APIs, reviews and notification delivery remain future scope.

User follow-up: complete local work first; prepare Atlas/GitHub/Render configurations; external accounts will be configured later; free services only.

## Scope
Express + Mongoose/MongoDB, vanilla HTML/CSS/JS, Bootstrap, Three.js, GSAP, Font Awesome, Chart.js. JWT in HttpOnly cookies, bcrypt, role authorization. Persist products, categories, users, carts, orders, payments, newsletter and contact requests. Server-authoritative prices, discounts, stock and transactional checkout with idempotency. COD, simulated success/failure, optional verified Razorpay test payments. Rule-based recommendations and optional Groq advice with no business mutations.

Homepage: header/logo; Home, Shop, Blog, About, Contact, Cart; trade-in offer; Super value deals / On all products; Shop Now; six services; featured products; arrivals; promotions; newsletter; contact/footer. Premium fashion branding, responsive layouts, restrained 3D interaction and reduced motion fallback.

Admin: overview, products, categories, inventory, customers, orders, payments, discounts, analytics, recommendations, settings. Secure manual CRUD, image uploads, stock and discount controls. Analytics from orders only.

## Implementation sequence
1. Architecture/database/backend, persistent local MongoDB replica set for credential-free development.
2. Customer browse/account/cart/checkout and order history.
3. Administration, analytics, image upload.
4. 3D enhancement, advice, metadata.
5. API/browser checks, actual screenshots, accurate test report.
6. Render/Atlas/GitHub deployment preparation; external credentials needed to publish.

## Constraints
No live money, secrets in source, report publication, fabricated sales, or AI write operations. No paid provisioning. Local port 3005. Public deployment is deferred by the user until external accounts are configured. Report alignment is evaluated against the inspected wireframes.
