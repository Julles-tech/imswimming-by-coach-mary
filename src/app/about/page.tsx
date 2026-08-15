import type { Metadata } from "next";
import { Award, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "About Coach Mary",
  description:
    "Meet Coach Mary Bernardo — a certified swim instructor with 17 years of experience teaching babies through adults in Oud Metha, Dubai.",
  path: "/about",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Safety before speed",
    description:
      "No swimmer is pushed past their comfort zone. Confidence is built in layers, and every layer is checked before the next one is added.",
  },
  {
    icon: HeartHandshake,
    title: "Patience as a method",
    description:
      "Fear doesn't respond to pressure. Coach Mary's approach is built around trust, repetition, and genuine warmth — especially for first-timers.",
  },
  {
    icon: Award,
    title: "Real, measurable progress",
    description:
      "Every swimmer has a clear next milestone, whether that's a first unassisted float or a faster 50m time.",
  },
];

const credentials = [
  "Certified Swimming Instructor",
  "Infant & Toddler Aquatics Certified",
  "First Aid & CPR Certified",
  "17 years teaching babies through adults",
  "Group, semi-private, private & home-pool formats",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <div
          aria-hidden
          className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-aqua-400/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl"
        />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-aqua-300">Our story</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Built on one belief: every swimmer deserves to feel safe first.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              IMswimming by Coach Mary began in Oud Metha with a simple goal — teach
              Dubai families to swim in a way that respects fear instead of rushing
              past it. Seventeen years later, that same philosophy still shapes every
              class, from a baby&apos;s first splash to an adult finally learning to
              swim on their own terms.
            </p>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <Section tone="surface" className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] shadow-lift">
              <Image
                src="/photos/coach-mary-portrait.webp"
                alt="Coach Mary Bernardo poolside in Oud Metha, Dubai"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-5">
                <p className="font-display text-sm font-bold text-white">
                  Coach Mary Bernardo — poolside, Oud Metha
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Meet your coach</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              {siteConfig.founder.name}
            </h2>
            <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-blue-500 dark:text-aqua-300">
              {siteConfig.founder.role} &middot; {siteConfig.founder.yearsExperience} years experience
            </p>
            <p className="mt-5 leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
              Coach Mary has spent 17 years in the water with swimmers of every age
              and ability — from babies taking their first dip to competitive squads
              chasing personal bests. She founded IMswimming to bring that same
              individualized, safety-first coaching directly to Dubai families,
              whether at her Oud Metha base or at your own building&apos;s pool.
            </p>
            <ul className="mt-6 space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-ink-900/80 dark:text-aqua-100/80">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-aqua-300" />
                  {c}
                </li>
              ))}
            </ul>
            <Button
              href={whatsappLink(defaultWhatsappMessage)}
              variant="whatsapp"
              size="md"
              className="mt-8"
            >
              <MessageCircle className="h-4 w-4" />
              Ask Coach Mary a question
            </Button>
          </Reveal>
        </Container>
      </Section>

      <Section tone="aqua" className="py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>What we stand for</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              The values behind every lesson plan.
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v) => (
              <Reveal key={v.title} as="li" className="list-none">
                <div className="flex h-full flex-col rounded-[var(--radius-lg)] bg-surface p-7 shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-navy-900 text-aqua-300">
                    <v.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900 dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-900/75 dark:text-aqua-100/75">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="navy" className="py-20 text-center sm:py-24">
        <Container className="flex flex-col items-center">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-extrabold text-white sm:text-4xl">
              Ready to meet Coach Mary in the water?
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Message us on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
