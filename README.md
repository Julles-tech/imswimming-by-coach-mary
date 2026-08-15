# IMswimming by Coach Mary

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?logo=framer)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-000000?logo=three.js)

The official marketing and booking website for **IMswimming by Coach
Mary**, a private swim school based in Oud Metha, Dubai, offering Baby &
Me, Private, Semi-Private, and Group swim lessons for babies through
adults — with 17 years of certified, safety-first coaching and home-pool
lessons available across Dubai.

The site's key conversion goal is getting visitors to message Coach Mary
directly on WhatsApp; a validated booking-request form is offered as a
secondary path.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** for styling
- **Framer Motion** for scroll/interaction animation
- **React Three Fiber** + **drei** for the animated hero water shader (lazy-loaded, respects `prefers-reduced-motion`)
- **react-hook-form** + **zod** for the contact/booking form
- **next-themes** for light/dark mode
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values before
deploying — see that file for what's required (the contact form's email
delivery is currently stubbed and needs a provider API key).

## Deployment

Deploy on [Vercel](https://vercel.com): import this repository, add any
environment variables from `.env.example`, and deploy. No additional
configuration is required.

## Project documentation

See [`CLAUDE.md`](./CLAUDE.md) for the full design-system reference,
architecture notes, and — importantly — a complete list of placeholder
content (contact details, testimonials, gallery, pricing assumptions) that
should be reviewed before this site goes live.

## License

Proprietary — © IMswimming by Coach Mary. All rights reserved.
