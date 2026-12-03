# Deployment Guide

This guide prepares a free-tier deployment. Creating accounts, accepting terms, choosing repository visibility and publishing remain for the project owner.

## GitHub

1. Create a new empty repository; do not add the report PDF, `.env`, `.data`, `node_modules` or any credential file.
2. From `ai-commerce`, inspect before committing: `git status --short`.
3. Commit the application and push it. `render.yaml` is included for Render Blueprint setup.

## MongoDB Atlas free tier

1. Create a free shared cluster and a database user with a long generated password.
2. In Network Access, use the narrowest practical IP rule. For Render, a temporary `0.0.0.0/0` rule is sometimes necessary; use a strong database password and remove it if a fixed egress path becomes available.
3. Copy the SRV connection string, substitute URL-encoded credentials, and add the database name `atelier`.
4. Atlas free clusters are replica sets, satisfying the checkout transaction requirement.

## Render

1. In Render, create a Web Service from the GitHub repository, or select “New Blueprint” and use `render.yaml`.
2. Use Node, build command `npm ci`, start command `npm start`, health check `/api/health`, and free plan.
3. Set the environment values from `.env.example`: `MONGODB_URI`, a random 48-byte `JWT_SECRET`, and the final HTTPS `SITE_URL`. Keep `NODE_ENV=production`.
4. Set Razorpay only with `rzp_test_` test keys. Set Groq only if you want AI wording; absence safely falls back to rules.
5. Deploy, then confirm `https://YOUR_HOST/api/health` responds `{"ok":true}` and exercise registration, checkout and administrator login.

Uploaded product images are re-encoded and stored in MongoDB, so Render’s ephemeral filesystem is not used. Monitor Atlas storage size: this is appropriate for a compact demonstration catalog, not an unlimited production media library.

## Google Search

After the public URL works:

1. Add a Google Search Console HTML-tag value as `GOOGLE_SITE_VERIFICATION`, redeploy, and verify ownership.
2. Submit `https://YOUR_HOST/sitemap.xml`.
3. Request indexing for the homepage and selected product URLs. `robots.txt`, page metadata, canonical URLs and product JSON-LD are implemented. Private account, cart, checkout, admin and API routes are excluded.

Deployment success means the site is publicly reachable. Search indexing is controlled by Google and can take additional time.
