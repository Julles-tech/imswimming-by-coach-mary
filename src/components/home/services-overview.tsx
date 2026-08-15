import { ArrowRight, Baby, User, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";

const iconMap = { baby: Baby, user: User, users: Users, "users-round": UsersRound };

const THEMES = [
  {
    front: "bg-orange-400/25",
    frontText: "text-navy-900",
    badge: "bg-white/60 text-orange-600",
    iconChip: "bg-orange-500 text-white",
    back: "bg-orange-500",
    backText: "text-white",
  },
  {
    front: "bg-navy-900",
    frontText: "text-white",
    badge: "bg-white/15 text-aqua-200",
    iconChip: "bg-white/15 text-white",
    back: "bg-blue-500",
    backText: "text-white",
  },
  {
    // Section behind these cards is tone="aqua" (bg-aqua-100) — a white
    // front keeps this card visible instead of blending into it.
    front: "bg-white dark:bg-navy-800",
    frontText: "text-navy-900 dark:text-white",
    badge: "bg-aqua-100 text-blue-500 dark:bg-navy-700 dark:text-aqua-200",
    iconChip: "bg-blue-500 text-white",
    back: "bg-aqua-500",
    backText: "text-white",
  },
  {
    front: "bg-sun-300",
    frontText: "text-navy-900",
    badge: "bg-white/60 text-orange-600",
    iconChip: "bg-gold-500 text-navy-950",
    back: "bg-gold-500",
    backText: "text-navy-950",
  },
];

export function ServicesOverview() {
  return (
    <Section tone="aqua" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>How we can work together</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              A class format for every swimmer in your family.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/services" variant="outline" size="md">
              See every class I teach
              <ArrowRight className="anim-arrow-nudge h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            const theme = THEMES[i % THEMES.length];
            return (
              <Reveal key={service.slug} as="li" className="list-none">
                <Link
                  href={`/services/${service.slug}`}
                  className="flip-card block h-64 shadow-soft transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flip-card-inner">
                    <div
                      className={`flip-card-face flex flex-col rounded-[var(--radius-lg)] p-6 ${theme.front} ${theme.frontText}`}
                    >
                      <div className={`flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] ${theme.iconChip}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold">{service.name}</h3>
                      <span className={`mt-2 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${theme.badge}`}>
                        {service.ageRange}
                      </span>
                      <p className="mt-auto pt-3 text-xs font-medium opacity-70">Hover for details</p>
                    </div>

                    <div
                      className={`flip-card-face flip-card-back flex flex-col justify-center rounded-[var(--radius-lg)] p-6 ${theme.back} ${theme.backText}`}
                    >
                      <Icon className="h-6 w-6 opacity-80" />
                      <h3 className="mt-3 font-display text-lg font-bold">{service.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed opacity-90">{service.tagline}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold">
                        Learn more
                        <ArrowRight className="anim-arrow-nudge h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
