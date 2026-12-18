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

The request forms currently show prototype confirmation pages only; they do not
send or store submissions. Connect a backend or form service before launch.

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
