import { ArrowRight, Baby, User, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";

const iconMap = { baby: Baby, user: User, users: Users, "users-round": UsersRound };

export function ServicesOverview() {
  return (
    <Section tone="aqua" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>Our programs</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              A class format for every swimmer in the family.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/services" variant="outline" size="md">
              View all programs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.slug} as="li" className="list-none">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-navy-900 text-aqua-300 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy-900 dark:text-white">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-blue-500 dark:text-aqua-300">
                    {service.ageRange}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                    {service.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-800 dark:text-aqua-200">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
