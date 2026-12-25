# Raghav S portfolio

The portfolio is served from the uploaded HTML and its assets in `public/site`. Next.js provides the root URL and the contact endpoint.

## Run locally

Install dependencies with `npm ci`, then run `npm run dev`. Use `npm run build` to check a production build.

## Contact email

The email button submits to `POST /api/contact` using Resend. Configure these environment variables in your deployment and in `.env.local` for local use.

- `RESEND_API_KEY` — your Resend API key
- `CONTACT_FROM_EMAIL` — a sender address on your verified Resend domain
- `CONTACT_TO_EMAIL` — optional recipient override, defaults to raghav@ragasgroups.com

Replies go to the visitor's email address. WhatsApp opens the visitor's WhatsApp app. Email delivery requires the above configuration and should be verified with a real submission after deployment.
