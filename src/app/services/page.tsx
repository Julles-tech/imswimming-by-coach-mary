import type { Metadata } from "next";
import { ArrowRight, Baby, MessageCircle, User, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/lib/services-data";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Swim Lesson Programs",
  description:
    "I teach Baby & Me, Private, Semi-Private, and Group swim lessons in Oud Metha, Dubai. Message me on WhatsApp and I'll recommend the right class myself.",
  path: "/services",
});

const iconMap = { baby: Baby, user: User, users: Users, "users-round": UsersRound };

// Rotates the same pink/blue/aqua/yellow theming used on the homepage's
// program cards, so this list doesn't read as one flat navy repeated 4 times.
const ICON_THEMES = [
  "bg-orange-500 text-white",
  "bg-blue-500 text-white",
  "bg-aqua-500 text-white",
  "bg-gold-500 text-navy-950",
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-aqua-300">How we can work together</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              A class for every age and every comfort level.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              I keep every class small and coach it personally, myself. Pricing
              depends on format, age, and location, so message me on WhatsApp and
              I&apos;ll send you a personal quote the same day.
            </p>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg" className="mt-8">
              <MessageCircle className="h-5 w-5" />
              Ask me for a quote
            </Button>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <Section tone="surface" className="py-20 sm:py-28">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon];
              const theme = ICON_THEMES[i % ICON_THEMES.length];
              return (
                <Reveal key={service.slug} as="li" className="list-none">
                  <div className="grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-8 shadow-soft sm:p-10 lg:grid-cols-[auto_1fr_auto]">
                    <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-md)] ${theme}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">
                          {service.name}
                        </h2>
                        <span className="rounded-full bg-aqua-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-500 dark:bg-navy-800 dark:text-aqua-300">
                          {service.ageRange}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-ink-900/60 dark:text-aqua-100/60">
                        {service.format}
                      </p>
                      <p className="mt-4 max-w-2xl leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
                        {service.description}
                      </p>
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {service.highlights.slice(0, 4).map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm text-ink-900/75 dark:text-aqua-100/75">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex shrink-0 flex-col gap-3">
                      <Button href={`/services/${service.slug}`} variant="secondary" size="md">
                        Details
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      <Button
                        href={whatsappLink(`Hi Coach Mary! I'd like a quote for ${service.name}.`)}
                        variant="whatsapp"
                        size="md"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Quote
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="aqua" className="py-16 sm:py-20">
        <Container className="flex flex-col items-center gap-4 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              {siteConfig.offer.headline} registration —{" "}
              <span className="text-blue-500 dark:text-aqua-300">
                {siteConfig.offer.priceNow} {siteConfig.offer.currency}
              </span>
            </h2>
            <p className="mt-3 text-sm text-ink-900/70 dark:text-aqua-100/70">
              {siteConfig.offer.ctaNote}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-800 hover:underline dark:text-aqua-200"
            >
              Or fill out my contact form
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
