import type { Metadata } from "next";
import { Baby, CheckCircle2, MessageCircle, User, Users, UsersRound } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { getServiceBySlug, services } from "@/lib/services-data";
import { whatsappLink } from "@/lib/site-config";

const iconMap = { baby: Baby, user: User, users: Users, "users-round": UsersRound };

// Same rotation as the /services list, so a program's color carries through
// from the card into its own detail page instead of resetting to plain navy.
const ICON_THEMES = [
  "bg-orange-500 text-white",
  "bg-blue-500 text-white",
  "bg-aqua-500 text-white",
  "bg-gold-500 text-navy-950",
];
const HIGHLIGHT_THEMES = [
  "bg-orange-400/20 dark:bg-navy-800",
  "bg-aqua-100 dark:bg-navy-800",
  "bg-aqua-100 dark:bg-navy-800",
  "bg-sun-300 dark:bg-navy-800",
];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon];
  const message = `Hi Coach Mary! I'd like a quote for ${service.name}.`;
  const themeIndex = services.findIndex((s) => s.slug === service.slug);
  const iconTheme = ICON_THEMES[themeIndex % ICON_THEMES.length];
  const highlightTheme = HIGHLIGHT_THEMES[themeIndex % HIGHLIGHT_THEMES.length];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-3xl">
          <Reveal>
            <div className={`flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] ${iconTheme}`}>
              <Icon className="h-7 w-7" />
            </div>
            <p className="mt-5 font-display text-sm font-bold uppercase tracking-wide text-aqua-300">
              {service.ageRange} &middot; {service.format}
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-aqua-100/85">{service.tagline}</p>
            <Button href={whatsappLink(message)} variant="whatsapp" size="lg" className="mt-8">
              <MessageCircle className="h-5 w-5" />
              Ask me about {service.shortName}
            </Button>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <Section tone="surface" className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">
                About this program
              </h2>
              <p className="mt-4 leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
                {service.description}
              </p>
            </Reveal>

            <Reveal delay={0.05} className="mt-10">
              <h3 className="font-display text-xl font-bold text-navy-900 dark:text-white">
                What I focus on
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.curriculum.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-[var(--radius-md)] border border-border-subtle p-5"
                  >
                    <p className="font-display text-sm font-bold text-navy-900 dark:text-white">
                      {c.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                      {c.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h3 className="font-display text-xl font-bold text-navy-900 dark:text-white">
                Common questions
              </h3>
              <div className="mt-5 space-y-5">
                {service.faqs.map((f) => (
                  <div key={f.question}>
                    <p className="font-display text-sm font-bold text-navy-900 dark:text-white">
                      {f.question}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal className={`rounded-[var(--radius-lg)] p-7 ${highlightTheme}`}>
              <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink-900/80 dark:text-aqua-100/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-aqua-300" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05} className="rounded-[var(--radius-lg)] border border-border-subtle p-7">
              <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                Ideal for
              </h3>
              <ul className="mt-4 space-y-3">
                {service.idealFor.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink-900/80 dark:text-aqua-100/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {h}
                  </li>
                ))}
              </ul>
              <Button href={whatsappLink(message)} variant="whatsapp" size="md" className="mt-6 w-full">
                <MessageCircle className="h-4 w-4" />
                Message me for pricing
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="navy" className="py-16 sm:py-20">
        <Container>
          <Reveal className="mb-8 max-w-2xl">
            <Eyebrow className="text-aqua-300">More programs</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Not quite the right fit?
            </h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Reveal key={s.slug} as="li" className="list-none">
                  <a
                    href={`/services/${s.slug}`}
                    className="block rounded-[var(--radius-md)] border border-white/15 p-5 transition-colors hover:bg-white/10"
                  >
                    <p className="font-display font-bold text-white">{s.name}</p>
                    <p className="mt-1 text-xs text-aqua-100/70">{s.ageRange}</p>
                  </a>
                </Reveal>
              ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
