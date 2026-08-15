import type { Metadata } from "next";
import { ArrowRight, Baby, MessageCircle, User, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/lib/services-data";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Swim Lesson Programs",
  description:
    "Baby & Me, Private, Semi-Private, and Group swim lessons in Oud Metha, Dubai. Message us on WhatsApp for a personalized class recommendation and quote.",
  path: "/services",
});

const iconMap = { baby: Baby, user: User, users: Users, "users-round": UsersRound };

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <div
          aria-hidden
          className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl"
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-aqua-300">Our programs</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              A swim program for every age and comfort level.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              Every class is capped small and coached personally by Coach Mary.
              Pricing depends on format, age group, and location — message us on
              WhatsApp and we&apos;ll send a personalized quote within the day.
            </p>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg" className="mt-8">
              <MessageCircle className="h-5 w-5" />
              Get a quote on WhatsApp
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
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Reveal key={service.slug} as="li" className="list-none">
                  <div className="grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-8 shadow-soft sm:p-10 lg:grid-cols-[auto_1fr_auto]">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-navy-900 text-aqua-300">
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
              Or fill out our contact form
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
