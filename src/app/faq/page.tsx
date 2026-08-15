import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FloatingBubbles } from "@/components/ui/floating-bubbles";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { faqCategories } from "@/lib/faq-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";
import { FaqAccordion } from "./faq-accordion";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "My answers to the questions I get asked most about classes, pricing, safety, and booking — swim lessons in Oud Metha, Dubai.",
  path: "/faq",
});

// A small rotating color tag per category — pink, yellow, blue — so the page
// doesn't read as one long uniform list.
const CATEGORY_DOTS = ["bg-orange-500", "bg-gold-500", "bg-blue-500"];

export default function FaqPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-40">
        <FloatingBubbles />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">FAQ</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Questions Dubai parents ask me most.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              Can&apos;t find your answer here? Message me directly — I reply
              personally, not with a bot.
            </p>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="max-w-3xl space-y-14">
          {faqCategories.map((cat, i) => (
            <Reveal key={cat.category}>
              <h2 className="mb-5 flex items-center gap-2.5 font-display text-xl font-extrabold text-navy-900 dark:text-white">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CATEGORY_DOTS[i % CATEGORY_DOTS.length]}`} />
                {cat.category}
              </h2>
              <FaqAccordion items={cat.items} />
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-cream-100 py-16 dark:bg-navy-950 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              Still have a question?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Ask me on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
