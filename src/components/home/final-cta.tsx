import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="relative bg-surface pt-4">
      <WaveDivider color="var(--color-navy-900)" />
      <div className="relative overflow-hidden bg-navy-900 py-20 sm:py-24">
        <Container className="relative flex flex-col items-center text-center">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl">
              Let&apos;s find your swimmer&apos;s next milestone together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-aqua-100/85">
              Message me on WhatsApp with your child&apos;s age (or your own swimming
              experience) and I&apos;ll recommend the right class myself — no forms,
              no waiting on a reply.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Message me on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
