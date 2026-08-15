import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";

export function OfferBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute right-1/3 top-0 h-40 w-40 rounded-full bg-sun-400/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-aqua-400/20 blur-3xl"
      />
      <Container className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-orange-600 px-4 py-1 font-display text-sm font-bold text-white">
            Limited-time offer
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
          <p className="mt-3 text-aqua-100/85">{siteConfig.offer.ctaNote}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
            <MessageCircle className="h-5 w-5" />
            Claim my spot on WhatsApp
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
