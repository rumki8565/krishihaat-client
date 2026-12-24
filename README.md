# KrishiHaat

**Farm-to-Home Harvest Pre-Order Platform**

KrishiHaat lets verified farmer groups sell an **upcoming harvest straight to city buyers before it is picked**. A buyer pre-orders the kilograms they need and pays online. The farmer knows the demand and is paid before the harvest, and the buyer gets traceable, fresh produce at a fair price without 3 to 4 middlemen.

## Live links

|                   |                                                |
| ----------------- | ---------------------------------------------- |
| Live site         | https://krishihaat-client-topaz.vercel.app     |
| Server (API)      | https://krishihaat-server-snowy.vercel.app     |
| Client repository | https://github.com/rumki8565/krishihaat-client |
| Server repository | https://github.com/rumki8565/krishihaat-server |

![Home page](docs/krishihaat.png)

## Test accounts

| Role                                                       | Email                    | Password     |
| ---------------------------------------------------------- | ------------------------ | ------------ |
| **Admin**                                                  | admin@krishihaat.com     | Admin1234    |
| **Operator** (verified)                                    | operator1@krishihaat.com | Operator1234 |
| **Operator** (verified)                                    | operator2@krishihaat.com | Operator1234 |
| **Operator** (not verified, shows the verification banner) | operator3@krishihaat.com | Operator1234 |
| **User (buyer)**                                           | buyer1@krishihaat.com    | Buyer1234    |
| **User (buyer)**                                           | buyer2@krishihaat.com    | Buyer1234    |
| **User (buyer)**                                           | buyer3@krishihaat.com    | Buyer1234    |

Google sign-in also works and creates a normal `user` account.

**Payments run in Stripe test mode, so no real money is charged.** Pay with the test card `4242 4242 4242 4242`, any future expiry date, any 3-digit CVC and any postcode.

## Key features

**Public**

- Home page with an animated hero, the 6 latest open batches, a "How KrishiHaat works" section and a "Why buy from farmers" section
- Harvest Batches page with **server-side search, filters (crop category, district), sort and pagination (9 per page)**, all kept in the URL
- Batch details with stock progress, operator summary, reviews and a **pre-order form with a live price summary**
- About page, farm-themed 404 page, loading skeletons and error pages
- Bangla / English and dark / light mode on every page

**Buyer (User)**

- Pre-order a batch and pay with Stripe Checkout
- Dashboard: stats, My Orders (status filter, rating and review, invoice PDF), Payment History
- AI Harvest Assistant chatbot

**Operator (farmer group)**

- Verified by the admin before posting batches (a banner explains this to new operators)
- Dashboard with aggregated stats, Add Batch (with an **AI description writer** and image upload), My Batches (edit while open, delete only with no confirmed orders, Mark Dispatched, Mark Delivered, Cancel Batch with a refund warning), and the order list of each batch

**Admin**

- Analytics with aggregated stats and a revenue chart
- Crops CRUD (a crop used by a batch can only be deactivated), user management with operator verification, all batches and all transactions with filters

**Platform**

- Role-based access with JWT (401 / 403), protected routes that survive a page reload
- No overselling: the stock is reduced by one atomic, conditional update. If two buyers pay for the last kilograms, the later order becomes **Refund Pending** with a clear message
- Stripe webhook as a backup, so a paid order is confirmed even if the buyer closes the tab
- Toasts, confirmation modals, friendly empty states, responsive design

## AI features (Google Gemini)

The Gemini API key lives **only on the server**. The client calls the server's own `/api/ai/...` routes.

1. **Harvest Assistant (buyers).** A chatbot that answers questions such as "I need 10 kg of good mango in Dhaka this month". It has a system instruction that keeps it on KrishiHaat topics. On every request the server sends the **real open batches and active crops from the database** in the prompt, so it only recommends batches that exist, and clickable batch cards appear under its answers. It shows a loading bubble and a friendly error (including when the free limit is reached). It is reached from the navbar's **AI Assistant** link.
2. **AI batch description writer (operators).** On the Add Batch page an operator enters a few keywords, and the AI writes the batch description in English or Bangla, which the operator can edit before saving.

## Optional features completed

Rating and review after delivery (with the farm's average rating on batch cards) · a second AI feature · invoice PDF download · Bangla / English toggle · dark / light mode

## Challenges completed

1. Server-side search, filter and sort on harvest batches
2. Token verification and role-based middlewares (`verifyToken`, `verifyUser`, `verifyOperator`, `verifyAdmin`)
3. Server-side pagination (9 per page)
4. No overselling of a batch

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Motion · BetterAuth (MongoDB adapter) · JWT · Express.js · MongoDB with Mongoose · Stripe · Google Gemini

## Packages used (client)

`next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css`, `shadcn` (component generator), `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `sonner`, `motion`, `next-themes`, `better-auth`, `mongodb`, `jose`, `recharts`, `jspdf`, `tsx`, `eslint`, `eslint-config-next`

## Run it locally

```bash
git clone https://github.com/rumki8565/krishihaat-client.git
cd krishihaat-client
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

The app runs at `http://localhost:3000` and needs the server (see the server repository) at the address in `NEXT_PUBLIC_API_URL`.

Environment variables (see `.env.example`): `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_IMGBB_API_KEY`, `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `BETTER_AUTH_TRUSTED_ORIGINS`, `JWT_SECRET` (must equal the server's), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. Only `NEXT_PUBLIC_` values reach the browser.

To create the demo accounts: `npm run seed:accounts` in this project, then `npm run seed` in the server project.

## Notes

- **Payments use Stripe (test mode)** instead of SSLCommerz, as instructed by the mentor. The same rules apply: the server calculates the total, verifies the payment before confirming, records every attempt, and refunds are marked as Refund Pending.
- A `reviews` collection was added to the 5 required collections for the optional rating feature.
- The invoice PDF is in English, because the PDF library's built-in fonts cannot draw Bangla.
- Seed data (10 crops, 17 batches in every status, paid orders, reviews) is created by `npm run seed` in the server project.
