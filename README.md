# Next Business Template

A production-ready SaaS template built with Next.js 15, TailwindCSS, and DaisyUI. Includes Authentication, Payments, and a Protected Dashboard.

## Features
- **Authentication**: NextAuth with Google & Magic Link (Email) support.
- **Database**: MongoDB with Mongoose.
- **Payments**: Stripe subscription integration (Starter/Pro plans).
- **Analytics**: PostHog pre-configured.
- **Error Tracking**: Sentry pre-configured.
- **UI**: TailwindCSS + DaisyUI for rapid styling.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd next-business-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   cp .env.example .env.local
   ```
   
   Open `.env.local` and fill in the values. The file contains comments explaining where to find each API key.
   
   > **Note**: For Stripe, make sure to add your `STRIPE_PRICE_ID_STARTER` and `STRIPE_PRICE_ID_PRO` which map to your config.ts plans.

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Configuration

### 1. General Config
Edit `config.ts` to update your App Name, Description, SEO tags, and Colors.

### 2. Stripe Plans
Define your pricing plans in `config.ts`. The `priceId` must match your Stripe Dashboard Product Price IDs.

### 3. Analytics (PostHog) Setup
1. Create an account at [PostHog](https://posthog.com).
2. Create a new project.
3. Go to Project Settings and copy your **Project API Key** and **Instance Address**.
4. Add them to `.env.local`:
   ```env
   NEXT_PUBLIC_POSTHOG_KEY=phc_YOUR_KEY
   NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
   ```
   
### 4. Error Tracking (Sentry) Setup
1. Create an account at [Sentry](https://sentry.io).
2. Create a new Next.js project.
3. Copy the **DSN** from Client Keys settings.
4. Add it to `.env.local`:
   ```env
   NEXT_PUBLIC_SENTRY_DSN=https://examplePublicKey@o0.ingest.sentry.io/0
   ```
5. Create an **Auth Token** in Sentry settings (Settings > Developer Settings > New Internal Integration) with `project:write` scope.
6. Add it to `.env.local` as `SENTRY_AUTH_TOKEN`.

## Deployment

Deploy easily on Vercel:
1. Push your code to GitHub.
2. Import project in Vercel.
3. Add all Environment Variables in Vercel Settings.
4. Deploy!
