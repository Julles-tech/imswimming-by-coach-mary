import { Home, ShieldCheck, Smile, Trophy } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";

const points = [
  {
    icon: ShieldCheck,
    title: "Safety first, always",
    description:
      "I pace every lesson to the swimmer in front of me, not the clock. I'm First Aid & CPR certified, and I will never rush a nervous swimmer.",
    front: "bg-aqua-100 dark:bg-navy-800",
    frontText: "text-navy-900 dark:text-white",
    iconChip: "bg-blue-500 text-white",
    back: "bg-aqua-500",
    backText: "text-white",
  },
  {
    icon: Trophy,
    title: "17 years, every age",
    description:
      "From 6-month-old babies to adult beginners, I've built my whole approach around meeting each swimmer exactly where they are — not where a curriculum says they should be.",
    front: "bg-sun-300 dark:bg-navy-800",
    frontText: "text-navy-900 dark:text-white",
    iconChip: "bg-gold-500 text-navy-950",
    back: "bg-gold-500",
    backText: "text-navy-950",
  },
  {
    icon: Home,
    title: "Your pool or mine",
    description:
      "I'm based in Oud Metha, but I also bring private and semi-private lessons to your own building's pool, anywhere in Dubai.",
    front: "bg-orange-400/25 dark:bg-navy-800",
    frontText: "text-navy-900 dark:text-white",
    iconChip: "bg-orange-500 text-white",
    back: "bg-orange-500",
    backText: "text-white",
  },
  {
    icon: Smile,
    title: "Kids actually ask for class",
    description:
      "Songs, games, and a lot of genuine patience — my students ask when their next swim class is, instead of dreading it.",
    front: "bg-navy-900",
    frontText: "text-white",
    iconChip: "bg-white/15 text-white",
    back: "bg-aqua-400",
    backText: "text-navy-950",
  },
];

export function UspSection() {
  return (
    <Section tone="surface" className="bg-usp-tone py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Why families choose to work with me</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
            I teach swimming the way a nervous first-timer actually needs it taught.
          </h2>
          <p className="mt-2 text-sm text-ink-900/60 dark:text-aqua-100/60">
            Hover a card (or tab to it) to flip it over.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <Reveal key={point.title} as="li" className="list-none">
              <div className="flip-card h-64 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift" tabIndex={0}>
                <div className="flip-card-inner">
                  <div
                    className={`flip-card-face flex flex-col items-center justify-center rounded-[var(--radius-lg)] p-6 text-center ${point.front} ${point.frontText}`}
                  >
                    <div className={`flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] ${point.iconChip}`}>
                      <point.icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold">{point.title}</h3>
                    <p className="mt-2 text-xs font-medium opacity-70">Hover to learn more</p>
                  </div>

                  <div
                    className={`flip-card-face flip-card-back flex flex-col justify-center rounded-[var(--radius-lg)] p-6 ${point.back} ${point.backText}`}
                  >
                    <point.icon className="h-6 w-6 opacity-80" />
                    <h3 className="mt-3 font-display text-base font-bold">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-90">{point.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
