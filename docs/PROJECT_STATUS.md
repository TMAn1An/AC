# Project status and decisions (read this first)

Last updated: 2026-12-06. This file records where the NEW project stands after the client negotiation, so work can resume from any machine or Claude account. Where it disagrees with older docs (`PRODUCTION_PLAN.md`, `ROADMAP.md`, `prototype/costs.html`, `marketing/*.pdf`), this file wins.

## Where things stand

- The clickable prototype in `prototype/` is done and was shown to the client.
- The client has not signed yet. He has not named his budget.
- Production build has not started. The stack is not chosen yet (options below).

## Agreed scope (four products)

| Product | Platforms | Notes |
| --- | --- | --- |
| Customer app | Android and iPhone | Shop (AC, bags, cosmetics) and AC service booking |
| Customer website | Browser | E-commerce site plus service booking, same accounts as the app |
| Partner app | Android and iPhone | One app for vendors and technicians. Role decided at sign in. A vendor can add technicians and can also work as a technician (one-tap role switch) |
| Admin dashboard | Browser | Runs services, shop, partners, payments |

The full client-facing feature list is `docs/client/FEATURES.md`. That is what the client was promised.

Dropped from the earlier five-app plan: the admin mobile app, and separate technician and vendor apps (merged into the Partner app).

## Decisions made with the client (Nov to Dec 2026)

- **No live tracking.** Customers see job status steps only (confirmed, assigned, on the way, arrived, working, done). Technicians open directions in their phone's map app. No background location. The prototype still shows the live map: update it to match.
- **No cash for technicians.** Service customers pay NEW online (bKash, Nagad, card). Technicians never collect money. Shop orders keep cash on delivery through the courier. In the prototype this is `AC.config.TECH_CASH = false` in `prototype/shared/data.js`, so cash can be turned on later.
- **Client provides all accounts.** NEW opens and pays for the payment gateway, SMS service, Google Play and App Store accounts, server and domain. We only connect them.
- **Products are entered by NEW staff**, not by us. We train them.
- **Design is approved.** No design revision rounds promised.
- **Not promised:** free bug-fix period after launch, speed or quality guarantees (removed from the feature list on request).

## Open questions

- **Vendor product listings.** `CLAUDE.md` records that the client earlier confirmed a multi-vendor marketplace (vendors sell their own products, admin approves). The new feature list does not mention it. Decide with the client whether it is in this deal before building.
- **Stack.** Not decided (see below).
- **Maps.** `CLAUDE.md` says no Google APIs (OpenStreetMap). With live tracking gone, the technician only needs a "directions" link to the phone's map app.

## Price and payment (internal, not for the client document)

- Quoted to the client: **৳2,70,000** for all four products. Treat it as the floor. If he bargains, cut features (for example, iPhone version of the Partner app later), not price.
- Planned payment: **40% advance (৳1,08,000) before work starts**, then the remaining 60% in three equal parts of ৳54,000: on delivery, 1 month after delivery, 2 months after delivery. If he refuses 40%, do not go below 30% advance.
- Write into the agreement: exact amounts and dates, a clear definition of "delivery" (website and admin live, both apps submitted to the stores or a test build shared), source code ownership passes after the final payment, support pauses if an installment is late.
- History: an e-commerce-only quote (website + admin, ৳1,97,000, 60/40) was made and superseded. It is kept in `docs/client/archive/`.

## Stack options (brainstorm, not decided)

| Part | Leading option | Alternative |
| --- | --- | --- |
| Customer app and Partner app | Flutter (one codebase for Android and iPhone) | None |
| Customer website | Next.js (Google can index it; Flutter Web is weak for search) | Laravel with Blade |
| Admin dashboard | Next.js in the same project as the website | Flutter Web |
| Backend | Supabase (Postgres, auth, storage, realtime): fastest to deliver | Laravel or NestJS with PostgreSQL on a VPS: cheaper to run, more build time |
| Payments | SSLCommerz (bKash, Nagad, cards in one integration) | Direct bKash API later |
| SMS | A Bangladesh SMS gateway (Supabase phone login needs a small custom function for it) | |
| Push notifications | Firebase Cloud Messaging | |

Supabase's paid plan has a monthly fee (check the current price) which the client pays as running cost.

## How to resume

1. Read this file, then `CLAUDE.md`, then `docs/client/FEATURES.md`.
2. Run the prototype: `./scripts/serve.sh`, then open `http://localhost:8080/`. The Partner app sign-in is `prototype/partner/index.html`.
3. Tests: `node scripts/smoke.mjs` (needs the server running and Playwright).
4. Next prototype tasks: remove the live map from customer tracking and the technician trip (status steps and a directions button instead), then settle the vendor-products question.
