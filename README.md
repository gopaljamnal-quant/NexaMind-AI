# NexaMindi AI website
Next.js (App Router), TypeScript, Tailwind. Needs Node 20+. Open the folder in VS Code.

    npm install
    cp .env.example .env.local
    npm run dev          # http://localhost:3000
    npm run typecheck
    npm run build && npm start

## Deploy (Vercel)
Push to GitHub, import the repository in Vercel, add the variables from .env.example, deploy, then add your domain. Rebuild after changing NEXT_PUBLIC_ values.

## Credentials and details
- Gmail: GMAIL_USER, GMAIL_APP_PASSWORD, ENQUIRY_TO. Turn on Google 2-Step Verification, then create an App Password at https://myaccount.google.com/apppasswords; do not use your regular Gmail password. GMAIL_USER is the sending account and ENQUIRY_TO is the inbox that receives enquiries; they can be the same address.
- Booking (e.g. Calendly): NEXT_PUBLIC_BOOKING_URL.
- Email, LinkedIn, site URL: NEXT_PUBLIC_*. Founder biography: lib/content.ts.
- Fill every [placeholder] in the privacy policy and terms.

Add these email variables to `.env.local` for local development and to the deployment environment for production. Restart or redeploy after changing them. Do not commit or share the App Password.

The rate limit is held in memory, so it is per server instance. Use a shared store or a firewall rule for stronger protection.

## Testing report
Done: production build with type check; HTTP status of the main routes, one service and one article page, sitemap, robots and icon; contact API with an empty request and a valid request with no email provider.
Not done: ESLint (not set up), browser, mobile, console, accessibility and link-by-link checks, and live email delivery.
