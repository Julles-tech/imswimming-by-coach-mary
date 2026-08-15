import { Star } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { testimonials } from "@/lib/testimonials-data";

export function SocialProof() {
  const featured = testimonials.slice(0, 3);

  return (
    <Section tone="cream" className="py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Trusted by Dubai families</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
            Real progress, from real parents and students.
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
          Representative feedback collected from IMswimming families.
        </p>
      </Container>
    </Section>
  );
}
