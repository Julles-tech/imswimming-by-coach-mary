import { Star } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { testimonials } from "@/lib/testimonials-data";

/** Diagonal, low-opacity repeat of the logo's wave-M mark — a watermark texture, not a decoration to read on its own. */
function LogoWatermark() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 z-0 h-full w-full text-navy-900/[0.05] dark:text-aqua-100/[0.06]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="logo-diagonal-pattern"
          width="170"
          height="170"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <g transform="translate(85,85) scale(0.42) translate(-120,-120)">
            <path
              d="M 58 158 C 58 108, 66 84, 85 84 C 103 84, 108 112, 120 128 C 132 112, 137 84, 155 84 C 174 84, 182 108, 182 158"
              fill="none"
              stroke="currentColor"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="176" cy="62" r="10" fill="currentColor" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#logo-diagonal-pattern)" />
    </svg>
  );
}

export function SocialProof() {
  const featured = testimonials.slice(0, 3);

  return (
    <Section tone="cream" className="overflow-hidden py-20 sm:py-28">
      <LogoWatermark />
      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>What Dubai families tell me</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
            In their own words, not mine.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((t) => (
            <Reveal key={t.name} as="li" className="list-none">
              <figure className="flex h-full flex-col rounded-[var(--radius-lg)] bg-surface p-6 shadow-soft">
                <div className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-900/85 dark:text-aqua-100/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-border-subtle pt-4">
                  <p className="font-display text-sm font-bold text-navy-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-ink-900/60 dark:text-aqua-100/60">
                    {t.relation} &middot; {t.program}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </RevealGroup>
        <p className="mt-6 text-center text-xs text-ink-900/50 dark:text-aqua-100/50">
          Representative feedback shared with me by IMswimming families.
        </p>
      </Container>
    </Section>
  );
}
