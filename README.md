# Tech with Ernie

A responsive IT support and cybersecurity training website built with React,
TypeScript, Vite, React Router, and Tailwind CSS v4.

## Get started

```bash
npm install
npm run dev
```

## Pages

- `/` — Home
- `/services` — Support services
- `/training` — Training sessions
- `/projects` — Web design and SaaS project showcase
- `/resources` — Security tips and guides
- `/resources/account-safety-checklist` — Account safety checklist
- `/about` — About Ernie
- `/book-session` — Booking request form
- `/request-quote` — Quote request form

Quote requests are delivered through a Vercel serverless function and Resend
once the environment variables below are configured. The quote API runs on
Vercel; GitHub Pages is static hosting and cannot process quote submissions.
Booking requests are still a prototype and do not send or store submissions.

## Project structure

```text
public/                  Static files, including Ernie's portrait
src/
  components/            Shared layout and UI components
  pages/                 Route-level page components
  App.tsx                Route definitions
  index.css              Tailwind import and design tokens
```

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` type-checks and builds the site for production.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.

## GitHub Pages

Pushing to `master` builds the Vite app and deploys it with GitHub Actions to
https://oldcode-dev.github.io/portfolio_project/.

## Quote email setup on Vercel

1. Create a Resend account and an API key with sending access. Keep the key
   private; never add it to frontend code or commit it to the repository.
2. In Resend, add `mail.techwithernie.com` as a sending domain. Copy the DNS
   records Resend provides into the DNS provider for `techwithernie.com`, then
   wait for Resend to verify the domain. Do not replace existing root-domain
   email records.
3. In the Vercel project, open **Settings → Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | Your private Resend API key |
   | `QUOTE_TO_EMAIL` | `techwithernie@gmail.com` |
   | `QUOTE_FROM_EMAIL` | `Tech with Ernie <quotes@mail.techwithernie.com>` |

   Add these to Production and Preview if you want to test on preview
   deployments.
4. Redeploy the Vercel project so the function receives the new variables.
5. Submit a test quote using an email address you can access. Confirm the
   request arrives at `QUOTE_TO_EMAIL` and the customer receipt arrives in the
   test inbox. Check spam folders if either is missing.

For local end-to-end testing, use `vercel dev` after linking the project and
pulling the Vercel environment variables. `npm run dev` serves only the Vite
frontend, not the `/api` function.

The quote API returns an error to the form if the owner notification cannot be
sent. If only the customer confirmation fails, the request is still delivered
to the owner and the confirmation page explains that the receipt email was not
sent.
