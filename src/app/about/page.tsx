import type { Metadata } from "next";
import { Award, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "About Coach Mary",
  description:
    "I'm Coach Mary Bernardo — 17 years teaching babies through adults to swim in Oud Metha, Dubai. Here's why I do it this way, and what to expect when we meet.",
  path: "/about",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Safety comes before speed",
    description:
      "I will never rush a swimmer past what they're ready for. We build confidence in layers, and I check every layer before we add the next one — no matter the age.",
    chip: "bg-blue-500 text-white",
  },
  {
    icon: HeartHandshake,
    title: "Patience is the whole method",
    description:
      "Fear doesn't respond to pressure, so I don't apply any. Trust, repetition, and a lot of genuine warmth — that's what actually gets a nervous swimmer into the water.",
    chip: "bg-orange-500 text-white",
  },
  {
    icon: Award,
    title: "Progress you can actually see",
    description:
      "I want every family to know exactly where their swimmer stands — whether the next goal is a first unassisted float or a stronger 50-metre time.",
    chip: "bg-gold-500 text-navy-950",
  },
];

const credentials = [
  "Certified Swimming Instructor",
  "Infant & Toddler Aquatics Certified",
  "First Aid & CPR Certified",
  "17 years teaching babies through adults",
  "Group, semi-private, private & home-pool lessons",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-aqua-300">My story</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              I believe every swimmer deserves to feel safe before they feel fast.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              I started IMswimming right here in Oud Metha with one simple idea —
              teach Dubai families to swim in a way that respects fear instead of
              rushing past it. Seventeen years on, that&apos;s still exactly how I
              teach: the same patience for a baby&apos;s first splash as for the
              adult who&apos;s finally ready to learn on their own terms.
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
            <Eyebrow>A little about me</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              {siteConfig.founder.name}
            </h2>
            <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-blue-500 dark:text-aqua-300">
              {siteConfig.founder.role} &middot; {siteConfig.founder.yearsExperience} years in the water
            </p>
            <p className="mt-5 leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
              I&apos;ve spent the last 17 years teaching swimmers of every age and
              every starting point — babies taking their very first dip, teenagers
              working toward a personal best, and adults who&apos;ve waited years to
              finally feel steady in the water. I started IMswimming so I could
              bring that same individual, safety-first attention to Dubai families
              directly, whether you come to me in Oud Metha or I come to you, at
              your own building&apos;s pool.
            </p>
            <p className="mt-4 leading-relaxed text-ink-900/80 dark:text-aqua-100/80">
              What hasn&apos;t changed in all that time is this: I teach the
              swimmer in front of me, not a script. That&apos;s true whether
              you&apos;re six months old or sixty.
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
              href={whatsappLink("Hi Coach Mary! I'd love to ask you a few questions before booking.")}
              variant="whatsapp"
              size="md"
              className="mt-8"
            >
              <MessageCircle className="h-4 w-4" />
              Ask me a question
            </Button>
          </Reveal>
        </Container>
      </Section>

      <Section tone="aqua" className="py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>What guides my teaching</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              The same three things, in every single lesson.
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v) => (
              <Reveal key={v.title} as="li" className="list-none">
                <div className="flex h-full flex-col rounded-[var(--radius-lg)] bg-surface p-7 shadow-soft">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] ${v.chip}`}>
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
              I&apos;d love to meet your swimmer in the water.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-aqua-100/85">
              Tell me a little about them — their age, their comfort in water so
              far — and I&apos;ll tell you honestly where I think we should start.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Message me on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
