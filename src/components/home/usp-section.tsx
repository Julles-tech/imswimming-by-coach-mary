import { Home, ShieldCheck, Smile, Trophy } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";

const points = [
  {
    icon: ShieldCheck,
    title: "Safety first, always",
    description:
      "Every lesson is paced to the swimmer, not the clock. Coach Mary is First Aid & CPR certified and never rushes a nervous swimmer.",
    chip: "bg-aqua-100 text-blue-500 dark:bg-navy-800 dark:text-aqua-300",
  },
  {
    icon: Trophy,
    title: "17 years, every age",
    description:
      "From 6-month-old babies to adult beginners, Coach Mary has built a curriculum that meets every swimmer exactly where they are.",
    chip: "bg-sun-400/25 text-orange-600 dark:bg-orange-600/20 dark:text-sun-400",
  },
  {
    icon: Home,
    title: "Your pool or ours",
    description:
      "Based in Oud Metha, with private and semi-private lessons available at your own building's pool anywhere in Dubai.",
    chip: "bg-orange-400/20 text-orange-600 dark:bg-navy-800 dark:text-orange-400",
  },
  {
    icon: Smile,
    title: "Loved by kids",
    description:
      "Songs, games, and genuine patience mean kids ask to go to swim class — not the other way around.",
    chip: "bg-gold-500/20 text-orange-600 dark:bg-gold-500/15 dark:text-gold-400",
  },
];

export function UspSection() {
  return (
    <Section tone="surface" className="py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Why families choose us</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
            Swimming, taught the way a nervous first-timer needs it taught.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <Reveal key={point.title} as="li" className="list-none">
              <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className={`flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] ${point.chip}`}>
                  <point.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900 dark:text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                  {point.description}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
