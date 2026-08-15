# CLAUDE.md — IMswimming by Coach Mary

This file documents the project for anyone (human or AI) picking it up later:
what it is, why it's built the way it is, and — most importantly — exactly
which details were invented and need review before this goes live.

## 1. Project overview

**Business:** IMswimming by Coach Mary
**Industry:** Private swim instruction / children's & adult swim lessons
**Location served:** Oud Metha, Dubai, UAE (plus home-pool lessons across Dubai)
**Target customer:** Parents of babies/toddlers/kids, teens, and adults who
want to learn to swim, in a market where safety and trust are the primary
purchase drivers.
**Core services:** Baby & Me, Private Classes, Semi-Private Classes, Group
Classes.
**Key conversion goal:** Get the visitor to message Coach Mary on WhatsApp
(every page repeats this CTA; the contact form is a secondary path).
**Unique selling points used throughout the copy:** 17 years of certified
coaching, safety-first/nervous-swimmer-friendly pacing, home-pool lessons
available, a ladies-only adult group, and a limited-time 55%-off
registration offer (130 AED → 60 AED).

This is a real, client-facing production build — not a template or demo.

## 2. Tech stack & rationale

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript | Latest stable `create-next-app` output at build time; satisfies "14+" requirement with current tooling, static generation for content pages, one dynamic API route for the contact form. |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.ts`) | Ships as the current Tailwind major with `create-next-app`; design tokens live in `src/app/globals.css`. |
| Animation | Framer Motion (scroll reveals, menu/accordion transitions) + React Three Fiber/drei (hero water shader) | Framer Motion for the UI-level micro-interactions; R3F isolated to one lazy-loaded hero component so the rest of the site stays light. |
| Forms | react-hook-form + zod (`src/lib/contact-schema.ts`, shared by the client form and the API route) | Type-safe validation on both sides with one schema. |
| Icons | lucide-react | Brand/social icons (Instagram, TikTok) were removed from recent lucide-react releases, so `src/components/icons/social-icons.tsx` has two small hand-drawn substitutes. |
| Theme | next-themes | Class-based dark mode (`.dark`) with system-preference default and a manual toggle in the nav. |
| Package manager | npm | Per brief. |

## 3. Design system

Colors, fonts, and spacing/radius/shadow tokens are defined once in
`src/app/globals.css` under `:root` / `.dark` and re-exposed to Tailwind via
`@theme inline`, so every `bg-navy-900`, `text-aqua-300`, `shadow-soft`, etc.
utility is generated from those tokens — there is no second source of truth.

**Palette** — extracted from the client's own Instagram promo graphics
(`docs/brand-reference/IGpost-1.png`, `IGpost-2.png`) rather than invented:

- `navy-950` `#071c2e` / `navy-900` `#0a2c47` / `navy-800` `#0e3a5c` — primary dark surfaces, nav, footer.
- `blue-500` `#1c77ae`, `aqua-500` `#3fa9e0`, `aqua-400` `#4fc1e9` — primary brand accent (pool-water blues from the flyer's gradient sky/water).
- `gold-500` `#f5b942`, `sun-400` `#ffd35c` — the flyer's sun/highlight yellows; `gold-500` is the primary CTA/button color everywhere, `sun-400` is the brighter glow/sparkle tone.
- `orange-600` `#e8622c` / `orange-500` `#f2894b` — the flyer's "Personal Coaching" ribbon and sandy-sunset orange. Added in a second design pass (see below) to push the tropical/kiddie energy further: hero sunset wash, decorative blobs on every page hero, USP icon chips, gallery tile gradients, offer banner.
- `coral-500` `#d9483a` — the flyer's "55% OFF" stamp red; reserved for genuine urgency/error states now that orange carries the general "warm accent" role.
- `cream-50/100` — light-mode background, evoking the flyer's sky rather than a stock white.

**Design note (v2 pass):** the first pass leaned on gold as the only warm
accent; the client asked for a stronger tropical/kiddie feel matching
`IGpost-1.png`'s sun-and-beach energy, so a full `orange`/`sun` scale was
added and threaded through the hero (a real sunset-over-pool gradient wash
+ warm-tinted wave foam in the shader + gold sparkles instead of white),
every page hero's decorative blobs, and the icon chips in the homepage USP
section (each card now gets a different warm/cool accent instead of one
uniform color) for a more playful, less corporate feel.

**Typography** — `next/font/google`:
- Display: **Baloo 2** (`--font-display`) — rounded and warm enough to feel kid-friendly without tipping into "childish," used for all headings, nav, buttons.
- Body: **Plus Jakarta Sans** (`--font-body`) — a clean, professional geometric sans for body copy, so the page reads as credible to parents, not just playful to kids. This pairing was a deliberate choice to serve the brief's dual tone ("loved by kids" + "professional, trustworthy").

**Layout rhythm / signature elements:**
- Alternating section "tones" (`cream` / `surface` / `navy` / `aqua`) create the color-block pacing.
- A repeating SVG **wave divider** (`src/components/ui/wave-divider.tsx`) between hero/dark sections and the content below — a pool lane-line motif used consistently as the signature transition device, instead of a hard edge.
- Rounded-pill buttons everywhere (`--radius-pill`), reinforcing the "soft, safe, kid-friendly" feel against the more structured card grid.
- Scroll-triggered reveal animation (`src/components/ui/reveal.tsx`) applied consistently to section content, single vocabulary reused everywhere rather than a different effect per section.

**Dark mode:** fully supported, system-aware by default with a manual toggle
(moon/sun icon in the nav). Not treated as an afterthought — every custom
component uses the `dark:` variant or theme tokens rather than hard-coded
light colors.

## 4. Reference site: what was replicated from aqua-tots.com

Per the brief, the mechanics/rhythm of aqua-tots.com were used as a hard
requirement, with 100% original content, brand, and visual identity:

- **Sticky nav that starts transparent over the hero and becomes a solid,
  shadowed bar on scroll** (`src/components/layout/navbar.tsx`), including a
  "Programs"-style dropdown (here: "Services") revealing the four class
  types on hover/focus.
- **Mobile hamburger → slide-down drawer menu** with staggered link
  entrance animation, matching the franchise-site mobile pattern.
- **Wave-shaped section dividers** between hero/dark bands and light
  content bands (see above).
- **Rounded, high-contrast CTA buttons repeated down every page**, with a
  persistent floating action button (there: "Book a Class"; here: WhatsApp,
  matching this brief's actual conversion goal).
- **Alternating color-block section pacing** (dark hero → light stats/USPs →
  tinted programs grid → dark offer band → light testimonials → gallery →
  dark final CTA) instead of one long homogeneous scroll.
- **Card-grid program/class presentation** with icon, age range, and a
  "Learn more" link into a dedicated detail page per program.
- **Scroll-triggered fade/slide-up reveals** on every section, not just the
  hero.

Nothing from aqua-tots.com's own name, logo, copy, imagery, or code was
copied — only the layout rhythm and interaction mechanics described above.

## 5. Hero: why a custom water shader (not a literal 3D object)

The hero (`src/components/home/hero-scene.tsx`) renders a custom GLSL
vertex/fragment shader on a plane — layered sine waves drive vertex
displacement, with an analytic-normal Lambert light term and a foam
highlight on wave crests — plus a `drei` `<Sparkles>` layer for shimmering
light glints, evoking a pool surface rather than a decorative abstract
shape. Water *is* this business's actual medium, so this was judged more
meaningful than a generic tech-demo 3D object or a literal rendered
swimmer. It is:
- **Lazy-loaded** via `next/dynamic({ ssr: false })` so the Three.js/R3F
  bundle is fully code-split from the rest of the site.
- **Reduced-motion aware**: `src/components/home/hero.tsx` checks
  `prefers-reduced-motion` and swaps the entire Canvas for a static CSS
  radial gradient when motion is disabled — the Canvas never mounts.

## 6. Folder structure

```
src/
  app/                       # App Router routes
    page.tsx                 # Home
    about/
    services/
      page.tsx                # Program overview
      [slug]/page.tsx          # Per-program detail (generateStaticParams)
    gallery/
    testimonials/
    faq/
    contact/
    api/contact/route.ts       # Form submission handler (see §8)
    not-found.tsx
    sitemap.ts / robots.ts
    opengraph-image.tsx        # Dynamic OG image (next/og)
  components/
    layout/                    # Navbar, Footer, WhatsApp FAB
    home/                       # Homepage-only sections
    forms/                       # ContactForm
    ui/                           # Button, Section/Container, Reveal, WaveDivider
    icons/                         # Instagram/TikTok substitutes (see §2)
  lib/
    site-config.ts              # All business facts: contact info, hours, offer, WhatsApp helper
    services-data.ts            # The 4 programs' full content
    photo-data.ts                # Homepage photo showcase captions/order (see §10)
    testimonials-data.ts
    faq-data.ts
    gallery-data.ts
    contact-schema.ts           # zod schema shared by form + API route
    metadata.ts                 # buildMetadata() helper for per-page SEO
public/
  logo/                        # Logo mark (webp + svg), see §7
docs/brand-reference/           # Client's original logo + IG promo graphics + the two skill guides used to build this site (not part of the deployed app)
```

## 7. Logo

The brief asked for a redesigned logo "with the same concept" as the
client's original (a diving-swimmer wave mark), modernized for kids,
parents, and professionalism, saved as a background-free webp.

What was built: a wave-formed lowercase **"M"** (reads as both the IM
initial and a pair of water ripples) in white, inside a navy-to-blue
gradient circular badge, with a small gold droplet accent and two aqua
wave-lines beneath — `public/logo/imswimming-logo-mark.webp` (transparent
background) and the source `imswimming-logo-mark.svg`.

**Deliberate technical choice:** the logo *mark* (icon) is the only part
baked into the raster/vector asset. The **wordmark** ("IMswimming" / "By
Coach Mary") is rendered as live text in the Baloo 2 webfont everywhere it
appears (nav, footer, 404 page), not drawn into the image. This keeps text
crisp at every size/DPI and avoids baking a specific font into a static
asset that would need regenerating on every copy change. `src/app/icon.png`
and `apple-icon.png` are rasterized from the same SVG for favicons.

## 8. Contact form — current state & what's stubbed

`src/app/api/contact/route.ts` validates submissions against the shared zod
schema and currently only `console.log`s them server-side — **no email or
CRM is wired up yet.** This is intentionally marked with a `TODO` in the
route file and in `.env.example`. To finish this:
1. Pick a provider (Resend is suggested — see `.env.example`).
2. Add the real API key to `.env.local` (gitignored).
3. Send the parsed submission to `CONTACT_NOTIFICATION_EMAIL` inside the
   route handler.

Until then, WhatsApp (the primary conversion path per the brief) works
fully today — every WhatsApp button/link opens `wa.me` with a pre-filled
message, no backend required.

## 9. How to run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — verified zero errors/warnings
npm run start    # serve the production build locally
npm run lint     # eslint
```

**Deploy:** push to GitHub and import into Vercel (zero extra config
needed); add any real env vars from `.env.example` in the Vercel project
settings once the contact-form provider is wired up.

## 10. Placeholders / assumptions to review

Everything below was invented or generalized to fill a gap in the brief, or
carried over from the client's promotional flyers with caveats. Review and
replace before launch.

**Contact details:**
- **Phone / WhatsApp number** `+971 56 116 2634` — pulled directly from the
  client's own real Instagram promo graphic (`IGpost-2.png`), *not*
  invented. Please confirm it's still current.
- **Email** `hello@imswimming.ae` — invented placeholder; no real inbox
  exists yet at this address.
- **Website domain** `www.imswimming.ae` — invented placeholder used for
  canonical URLs/structured data/metadata; not a registered domain.
- **Instagram/TikTok handles** `@imswimming.bycoachmary` — invented
  placeholder pattern based on the display name shown in the client's own
  logo; real handles need to be confirmed and swapped into
  `src/lib/site-config.ts`.
- **Business hours** (Sat–Thu 9am–8pm, Fri by appointment) — invented;
  brief did not specify.

**Location:**
- Brief specifies Oud Metha, Dubai as the served location, which is used
  throughout. One promo flyer (`IGpost-1.png`) referenced a different
  one-off cohort location ("Sustainable City") — intentionally not used,
  since it conflicts with the brief.
- The Contact page's embedded map uses a generic "Oud Metha, Dubai" search
  query, not a verified street address or exact pin.

**Pricing:**
- The 55%-off registration offer (130 → 60 AED) is real, from the client's
  own flyer, and used as the site-wide promotional hook.
- Per-class pricing is intentionally never quoted (matches brief's "DM for
  quote" pricing model) — every price mention routes to WhatsApp.

**Class schedule / age bands:**
- The client's flyers listed specific time slots and dates tied to a past
  cohort (some already in the past relative to today). Those exact
  times/dates were **not** reproduced (they'd read as stale); age bands
  (Baby & Me 6mo–3y, kids 3–14y across formats, adults 15+) were
  generalized from the flyer into evergreen program descriptions instead.

**Coach bio:**
- Name, years of experience (17), and certifications listed on the About
  page are drawn from the client's own real promotional material, not
  invented — but the exact certification names should be verified with
  Coach Mary for accuracy before publishing.

**Homepage & About photos (`public/photos/`, `src/lib/photo-data.ts`):**
- These are **real, un-invented photos** — cropped directly from the
  client's own Instagram promo graphics (`docs/brand-reference/IGpost-1.png`,
  `IGpost-2.png`), which already show Coach Mary in the pool with babies,
  toddlers, and a kids' group class. They are *not* stock photos and no
  images of unrelated third parties were used.
- They were flyer graphics originally, so resolution is modest (upscaled
  slightly with sharpening) and a couple of tiles retain a faint white
  border sliver from the source's polaroid-style framing. Treat as a
  strong temporary placeholder — swap for fresh, individually shot
  photography (ideally at native resolution) when available, keeping the
  same file names in `public/photos/` so no code changes are needed.
- The About page portrait (`coach-mary-portrait.webp`) is a genuine crop of
  Coach Mary from the same source material, not a stock image.

**Testimonials (`src/lib/testimonials-data.ts`):**
- All 5 are fabricated, clearly representative-only placeholders (also
  labeled as such on both the home and testimonials pages). Replace with
  real client reviews before launch.

**Gallery (`src/lib/gallery-data.ts`):**
- The brief asked for real IG/TikTok class videos. No real post URLs were
  provided, so the gallery uses styled placeholder tiles (gradient +
  caption + platform icon) that link out to the Instagram/TikTok profile
  pages rather than fabricating fake embeds. Once real public post
  permalinks exist, replace the tiles with the official Instagram/TikTok
  oEmbed embed code for authentic in-page video.

**OG image:** `src/app/opengraph-image.tsx` generates a social-share image
at request time from a simplified inline recreation of the logo mark
(via `next/og`), rather than a designed static asset — functional, but a
designer pass would improve it.

**GitHub repository:** not yet created — the GitHub CLI (`gh`) is not
installed in this environment. See the final summary message for exact
next steps.
