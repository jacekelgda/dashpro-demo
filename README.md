# DashPro Demo Store

A standalone demo website for testing DashPro integrations. This can be deployed independently to generate test data for your DashPro dashboard.

## Features

- ✅ Stripe Checkout integration (test mode)
- ✅ Google Analytics 4 tracking
- ✅ Multiple subscription plans
- ✅ One-time purchase option
- ✅ Conversion tracking

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add:
   - `STRIPE_SECRET_KEY` - Your Stripe test secret key
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID` - Your GA4 Measurement ID

3. **Run the development server:**
   ```bash
   npm run dev
   ```

   The demo store will be available at `http://localhost:3001`

## Deployment

### Vercel (Recommended)

**Option 1: Deploy as separate repository (Easiest)**

1. **Create a new repository:**
   ```bash
   cd demo-app
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-new-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Import your new GitHub repository
   - Add environment variables:
     - `STRIPE_SECRET_KEY`
     - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
   - Deploy!

**Option 2: Deploy from existing repo with root directory**

1. **Push to GitHub** (if not already):
   ```bash
   git add demo-app
   git commit -m "Add demo app"
   git push
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Import your GitHub repository
   - In Project Settings → General → Root Directory
   - Set Root Directory to: `demo-app`
   - Add environment variables:
     - `STRIPE_SECRET_KEY`
     - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
   - Deploy!

### Railway

1. Create new project on Railway
2. Connect GitHub repository
3. Add environment variables
4. Deploy!

### Render

1. Create new Web Service
2. Connect GitHub repository
3. Build Command: `npm install && npm run build`
4. Start Command: `npm start`
5. Add environment variables
6. Deploy!

## Testing

1. Visit your deployed demo store
2. Click "Subscribe Now" on any plan
3. Use Stripe test card: `4242 4242 4242 4242`
4. Complete the checkout
5. Data will appear in:
   - Stripe Dashboard (test mode)
   - Google Analytics 4
   - DashPro Dashboard (after syncing)

## Environment Variables

- `STRIPE_SECRET_KEY` - Your Stripe test secret key (starts with `sk_test_`)
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` - Your GA4 Measurement ID (format: `G-XXXXXXXXXX`)

## Notes

- All payments are in Stripe test mode
- Use test card numbers for checkout
- GA4 tracking is optional (works without it, just won't track analytics)
- This is a standalone app - no database or dashboard dependencies

