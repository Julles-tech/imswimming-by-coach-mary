import type { Metadata } from "next";
import { MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { whatsappLink } from "@/lib/site-config";
import { testimonials } from "@/lib/testimonials-data";

export const metadata: Metadata = buildMetadata({
  title: "Testimonials",
  description:
    "What Dubai families tell me after class — real feedback from Baby & Me, private, semi-private, and group swim lesson families.",
  path: "/testimonials",
});

const stats = [
  { value: "17", label: "Years coaching", color: "text-gold-400" },
  { value: "6 mo+", label: "Youngest students", color: "text-orange-400" },
  { value: "4", label: "Class formats", color: "text-aqua-300" },
  { value: "100%", label: "Personalized pacing", color: "text-gold-400" },
];

export default function TestimonialsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">Testimonials</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              What families tell me after class.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              Representative feedback shared with me by parents and adult
              students — because I believe trust is earned one class at a time,
              not claimed.
            </p>
          </Reveal>
        </Container>

        <Container className="relative mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <p className={`font-display text-3xl font-extrabold sm:text-4xl ${s.color}`}>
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
            {testimonials.map((t, i) => (
              <Reveal key={t.name} as="li" className="list-none">
                <figure
                  className="flex h-full flex-col rounded-[var(--radius-lg)] border-x border-b border-t-4 border-border-subtle bg-surface p-6 shadow-soft"
                  style={{
                    borderTopColor: ["#ef3f6c", "#ffc600", "#00aeef"][i % 3],
                  }}
                >
                  <div className="flex gap-0.5" aria-hidden>
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} className="h-4 w-4 fill-gold-500 text-gold-500" />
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
            Representative feedback shared with me by IMswimming families.
          </p>
        </Container>
      </section>

      <section className="bg-cream-100 py-16 dark:bg-navy-950 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              I&apos;d love to help write your family&apos;s story next.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(`Hi Coach Mary! I saw the reviews and I'd like to book a class.`)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Message me on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
