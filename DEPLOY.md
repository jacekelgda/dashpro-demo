# Quick Deploy Guide for Demo App

## Easy Method: Separate Repository

The easiest way to deploy the demo app is to create a separate repository:

### Step 1: Create New Repository

```bash
cd demo-app
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Create GitHub Repository

1. Go to GitHub and create a new repository (e.g., `dashpro-demo-store`)
2. Don't initialize with README

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/dashpro-demo-store.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your `dashpro-demo-store` repository
4. Vercel will auto-detect Next.js settings
5. Add environment variables:
   - `STRIPE_SECRET_KEY` = `sk_test_...`
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID` = `G-XXXXXXXXXX`
6. Click "Deploy"

That's it! Your demo store will be live in ~2 minutes.

---

## Alternative: Deploy from Main Repo

If you want to keep everything in one repo:

1. **In Vercel Project Settings:**
   - Go to Settings → General
   - Find "Root Directory"
   - Click "Edit"
   - Enter: `demo-app`
   - Save

2. **Add environment variables** and redeploy

---

## After Deployment

1. Visit your deployed URL
2. Test with Stripe test card: `4242 4242 4242 4242`
3. Check Stripe Dashboard for transactions
4. Check GA4 for tracking data
5. Sync in DashPro dashboard to see the data!

