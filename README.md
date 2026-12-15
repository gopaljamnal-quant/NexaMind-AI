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
- Resend: RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM (verified domain). Without them the form says nothing was sent.
- Booking (e.g. Calendly): NEXT_PUBLIC_BOOKING_URL.
- Email, LinkedIn, site URL: NEXT_PUBLIC_*. Founder biography: lib/content.ts.
- Fill every [placeholder] in the privacy policy and terms.

The rate limit is held in memory, so it is per server instance. Use a shared store or a firewall rule for stronger protection.

## Testing report
Done: production build with type check; HTTP status of the main routes, one service and one article page, sitemap, robots and icon; contact API with an empty request and a valid request with no email provider.
Not done: ESLint (not set up), browser, mobile, console, accessibility and link-by-link checks, and live email delivery.
