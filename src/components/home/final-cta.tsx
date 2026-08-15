import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="relative bg-cream-100 pt-4 dark:bg-navy-950">
      <WaveDivider color="var(--color-navy-900)" />
      <div className="bg-navy-900 py-20 sm:py-24">
        <Container className="flex flex-col items-center text-center">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl">
              Ready to see your swimmer&apos;s next milestone?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-aqua-100/85">
              Message Coach Mary on WhatsApp with your child&apos;s age (or your own
              swimming experience) and get a personalized class recommendation and
              quote — no forms, no waiting.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Start on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
