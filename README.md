# NutShreshth Web (Next.js + Supabase)

Premium, scalable starter ecommerce storefront for NutShreshth dry fruits.

## What is included

- Next.js App Router + TypeScript + Tailwind CSS
- Core ecommerce pages:
  - Home
  - Products list
  - Product detail
  - Cart (starter)
  - Checkout (no gateway yet)
  - Orders
  - About
  - Contact
  - Login placeholder
- Supabase integration with fallback seed products
- SQL schema for `products`
- WhatsApp-first ordering flow (for phase 1)

## Run locally

1. Install dependencies
   - `npm install`
2. Add environment variables
   - Copy `.env.example` to `.env.local`
   - Fill values:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Start app
   - `npm run dev`

If env vars are missing, the app still works using fallback local products.

## Supabase setup (step-by-step)

1. Create a Supabase project.
2. In Supabase dashboard:
   - Go to `SQL Editor`
   - Open `supabase/schema.sql` from this repo
   - Paste and run it
3. In Supabase dashboard:
   - Go to `Project Settings -> API`
   - Copy:
     - Project URL
     - Anon public key
4. In your app:
   - Set them in `.env.local` as:
     - `NEXT_PUBLIC_SUPABASE_URL=<project-url>`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>`
5. Restart app (`npm run dev`).
6. Verify:
   - Open `/products`
   - You should see products loading from Supabase table.

## Vercel deployment + Supabase linking

1. Push this project to GitHub.
2. Import repo into Vercel.
3. In Vercel project settings:
   - Add Environment Variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.
5. On each env change, trigger redeploy.

## Phase 1 order flow recommendation (no payment gateway)

- Add to cart (UI)
- Checkout form collects:
  - customer name
  - phone
  - address
  - cart items
- On submit:
  - Save order in Supabase `orders` table
  - Redirect to WhatsApp prefilled message for confirmation

This keeps operations simple and allows manual verification + COD.

## Suggested phase 2 upgrades

- Supabase Auth (customer login/signup)
- Persistent cart by user
- Admin dashboard for inventory/order management
- Razorpay/Stripe payment integration
- Order tracking statuses and notifications
