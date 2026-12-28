# Arham Saqeef Portfolio

Personal portfolio website for Arham Saqeef. Built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, React Email, Resend, and Vercel Analytics.

Live site: https://arhamsaqeef.vercel.app

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. Start the dev server with `npm run dev`.

The dev and build commands first rebuild `public/arham-portrait.webp` and `public/swimming.webp` from the base64 parts in `assets/`.

## Scripts

- `npm run dev` - start the local dev server.
- `npm run build` - create a production build and generate robots.txt and sitemap.xml.
- `npm run start` - serve the production build.
- `npm run lint` - run ESLint.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for contact form) | Sends contact form emails through Resend. |
| `CONTACT_TO_EMAIL` | No | Recipient address. Defaults to `nilufahmed@gmail.com`. |
| `CONTACT_FROM_EMAIL` | No | Verified sender. Defaults to `Arham Saqeef <onboarding@resend.dev>`. |

## Contact form

The form uses a server action in `actions/sendEmail.ts`. The shared logic lives in `lib/contact.ts` and is also used by `app/api/contact/route.ts`. It validates input, checks Vercel BotID when available, rate limits requests, and sends email through Resend.

## Project structure

- `app/` - layout, page, metadata routes, error pages, and the contact API route.
- `actions/` - server action for the contact form.
- `components/` - page sections and UI pieces.
- `context/` - theme and active section providers.
- `lib/` - content data, site constants, contact logic, types, and helpers.
- `email/` - React Email template.
- `scripts/` - image build script.
- `assets/` - base64 parts for generated images.
- `public/` - static files.

## Deploy

Deploy on Vercel and set `RESEND_API_KEY` in the project environment variables.
