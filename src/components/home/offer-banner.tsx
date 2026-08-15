import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export function OfferBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      <Container className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-orange-600 px-4 py-1 font-display text-sm font-bold text-white">
            For a limited time
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            {siteConfig.offer.headline} registration —{" "}
            <span className="text-gold-400">
              {siteConfig.offer.priceNow} {siteConfig.offer.currency}
            </span>{" "}
            <span className="text-lg font-semibold text-aqua-100/60 line-through">
              was {siteConfig.offer.priceWas} {siteConfig.offer.currency}
            </span>
          </h2>
          <p className="mt-3 text-aqua-100/85">
            It&apos;s my way of making that first class an easier decision.{" "}
            {siteConfig.offer.ctaNote}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
            <MessageCircle className="h-5 w-5" />
            Message me to get started
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
