import type { Metadata } from "next";
import { MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { whatsappLink } from "@/lib/site-config";
import { testimonials } from "@/lib/testimonials-data";

export const metadata: Metadata = buildMetadata({
  title: "Testimonials",
  description:
    "What Dubai families say about IMswimming by Coach Mary — real feedback from Baby & Me, private, semi-private, and group swim lesson families.",
  path: "/testimonials",
});

const stats = [
  { value: "17", label: "Years coaching" },
  { value: "6 mo+", label: "Youngest students" },
  { value: "4", label: "Class formats" },
  { value: "100%", label: "Personalized pacing" },
];

export default function TestimonialsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-40">
        <div
          aria-hidden
          className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl"
        />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">Testimonials</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              What families say after class.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              Representative feedback from IMswimming parents and adult students —
              because trust is earned one class at a time.
            </p>
          </Reveal>
        </Container>

        <Container className="relative mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <p className="font-display text-3xl font-extrabold text-gold-400 sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-aqua-100/70">
                {s.label}
              </p>
            </Reveal>
          ))}
        </Container>

        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Reveal key={t.name} as="li" className="list-none">
                <figure className="flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-soft">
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
          <p className="mt-8 text-center text-xs text-ink-900/50 dark:text-aqua-100/50">
            Representative feedback collected from IMswimming families — see CLAUDE.md for
            the note on replacing with verified reviews.
          </p>
        </Container>
      </section>

      <section className="bg-cream-100 py-16 dark:bg-navy-950 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              Ready to write your own success story?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(`Hi Coach Mary! I saw the reviews and I'd like to book a class.`)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Message Coach Mary on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
