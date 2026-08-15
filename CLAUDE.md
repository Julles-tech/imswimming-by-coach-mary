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
| Animation | Framer Motion (scroll reveals, menu/accordion transitions) + hand-built CSS/SVG animation for the hero background | Framer Motion for UI-level micro-interactions. The hero background was originally a React Three Fiber water shader; see §5 for why it was replaced with a pure CSS/SVG 2D scene (no WebGL dependency at all now). |
| Forms | react-hook-form + zod (`src/lib/contact-schema.ts`, shared by the client form and the API route) | Type-safe validation on both sides with one schema. |
| Icons | lucide-react | Brand/social icons (Instagram, TikTok) were removed from recent lucide-react releases, so `src/components/icons/social-icons.tsx` has two small hand-drawn substitutes. |
| Package manager | npm | Per brief. |

## 3. Design system

Colors, fonts, and spacing/radius/shadow tokens are defined once in
`src/app/globals.css` under `:root` and re-exposed to Tailwind via
`@theme inline`, so every `bg-navy-900`, `text-aqua-300`, `shadow-soft`, etc.
utility is generated from those tokens — there is no second source of truth.

**Palette (current, v3) — matched to a reference site the client named:**
[rackleyswimming.com.au](https://rackleyswimming.com.au/). The client asked
to use that site's colors directly ("light blue, pink, yellow, dark blue,
gray and white"); the exact hex values below were pulled from that site's
own live CSS (`--e-global-color-primary/secondary/accent/text` custom
properties and a star-icon SVG asset), not eyeballed:

- `navy-950` `#001d3d` / `navy-900` `#003568` (**Rackley's exact primary**) / `navy-800` `#0a4a86` — primary dark surfaces, nav, footer, hero water shader's deep tone.
- `blue-500` `#0672a6` — a darkened mid-blue used only where blue needs to work as small/body text on a light background (their `#00AEEF` fails AA contrast as text at that size).
- `aqua-500` `#00aeef` (**Rackley's exact secondary**), `aqua-300` `#6acff6` (**their exact light-blue swatch**) — backgrounds, icons, large elements, shader's shallow-water tone.
- `gold-500` `#ffc600` (**Rackley's exact yellow**, sourced from their star-rating icon), `sun-400` `#ffe066` — primary CTA/button color and light glow/sparkle tone. Token *names* kept as `gold-*`/`sun-*` from the previous pass rather than renamed to `yellow-*`, to avoid a sweeping rename across every component — see the note in `globals.css`.
- `orange-500` `#ef3f6c` (**Rackley's exact accent pink**), `orange-400` `#f69ca6` (their light-pink tint) — token names kept as `orange-*` for the same reason, but the hue is now pink: offer badges, decorative hero blobs, gallery gradients, icon chips.
- `coral-500` `#e62626` — a red actually seen on Rackley's site, reserved for genuine urgency/error states (form validation messages).
- `gray-600` `#707070` (their body-text gray), `gray-300` `#c1c1c1` — new neutral tokens, used sparingly alongside the navy/white-driven neutrals already in place.
- `cream-50` `#ffffff` / `cream-100` `#f7f7f8` — plain white and off-white, matching the reference's much more neutral (less blue-tinted) light background than the original v1 palette.
- `ink-900` `#232323` — body text, shifted from a navy-tinted near-black to a true neutral to match the reference's gray-driven text system.

**Design history:** v1 launched with colors extracted from the client's own
Instagram flyers (navy/aqua/gold only). v2 added a tropical orange/sun
scale for a stronger kiddie/sunset feel. v3 (current) replaced that
orange/sunset direction with the Rackley Swimming reference palette above
per explicit client request — same token architecture and usage sites
(hero gradient + shader, every page hero's decorative blobs, USP icon
chips, gallery tile gradients, offer banner, logo mark), just repointed to
the new hex values, which is why one hero shows a yellow→pink→light-blue→navy
gradient sequence rather than a single sunset hue.

**Typography** — `next/font/google`:
- Display: **Baloo 2** (`--font-display`) — rounded and warm enough to feel kid-friendly without tipping into "childish," used for all headings, nav, buttons.
- Body: **Plus Jakarta Sans** (`--font-body`) — a clean, professional geometric sans for body copy, so the page reads as credible to parents, not just playful to kids. This pairing was a deliberate choice to serve the brief's dual tone ("loved by kids" + "professional, trustworthy").

**Layout rhythm / signature elements:**
- Alternating section "tones" (`cream` / `surface` / `navy` / `aqua`) create the color-block pacing.
- A repeating SVG **wave divider** (`src/components/ui/wave-divider.tsx`) between hero/dark sections and the content below — a pool lane-line motif used consistently as the signature transition device, instead of a hard edge.
- Rounded-pill buttons everywhere (`--radius-pill`), reinforcing the "soft, safe, kid-friendly" feel against the more structured card grid.
- Scroll-triggered reveal animation (`src/components/ui/reveal.tsx`) applied consistently to section content, single vocabulary reused everywhere rather than a different effect per section.

**Theme:** light mode only, by explicit client request. The site previously
shipped a fully-supported dark mode (`next-themes`, a `.dark` token set, and
a nav toggle); this was removed entirely — no theme provider, no toggle, no
`dark:` variants — rather than just hiding the toggle, so there's a single
rendering path and CSS variables in `src/app/globals.css` are the only
source of truth for color.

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

## 5. Hero background: "Sunny Pool Day" (2D, not 3D)

**History:** the hero originally rendered a custom GLSL water-shader plane
via React Three Fiber. The client asked for a hand-illustrated, kid-appealing
2D scene instead — something a parent (or a toddler) would recognize as
"this is a kids' swim school" at a glance, not an abstract tech effect. The
3D approach was removed entirely (`three`, `@react-three/fiber`,
`@react-three/drei` are no longer dependencies) and replaced with
`src/components/home/pool-background.tsx`, pure CSS/SVG, no WebGL:

- **A slowly-spinning sunburst** (`Sunburst`, 14 rounded rays + a glowing
  core, `sun-spin` 90s rotation) anchored in the top-right corner.
- **Three translucent wave "ribbons"** (`WaveRibbon`) — the same tiled/loop
  technique as `WaveDivider` (draw one wave path twice at `width: 200%`,
  animate `translateX` 0 → -50% for a seamless scroll), at different
  heights, colors, speeds, and directions for a layered parallax feel.
- **A field of 22 rising bubbles** in all four brand colors + white,
  hand-tuned sizes/speeds/delays (`bubble-rise`), each with a `rest` height
  used as its static resting position.
- **Three flat, chunky pool-toy doodles** — a beach ball, a rubber duck, a
  striped swim ring (`pool-doodles.tsx`) — positioned in the corners,
  desktop/tablet only (`lg:block`/`xl:block`) so they never compete with
  centered text on small screens, each gently bobbing (`toy-bob`).

**Reduced-motion handling is intentionally not the "collapse duration to
~0" trick used elsewhere in this file.** That approach snaps an infinite
animation to its *last* keyframe — for `bubble-rise` that's fully
transparent and translated off-screen, i.e. every bubble would just vanish.
Instead, all four animation classes (`pool-anim-wave-l/r`, `pool-anim-bubble`,
`pool-anim-sun`, `pool-anim-toy`) are defined *inside*
`@media (prefers-reduced-motion: no-preference)` in `globals.css`, and every
element already has a sensible static resting style (its own position/
rotation/opacity) applied outside that block. Reduced-motion users get the
full illustrated composition, just motionless — nothing is hidden or
mounted/unmounted conditionally, so there's no client-side reduced-motion
hook needed in `hero.tsx` at all anymore.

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
