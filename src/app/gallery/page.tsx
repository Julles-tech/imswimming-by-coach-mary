import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { InstagramIcon, TiktokIcon } from "@/components/icons/social-icons";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { WaveDivider } from "@/components/ui/wave-divider";
import { buildMetadata } from "@/lib/metadata";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/site-config";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = buildMetadata({
  title: "Class Gallery",
  description:
    "Watch real IMswimming classes — Baby & Me, private, semi-private, and group lessons — from our Instagram and TikTok.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 text-white sm:pt-40">
        <Image
          src="/photos/freestyle-action-banner.webp"
          alt=""
          fill
          priority
          aria-hidden
          className="object-cover opacity-30"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/85 to-navy-900/60"
        />
        <div
          aria-hidden
          className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-aqua-400/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-sun-400/20 blur-3xl"
        />
        <Container className="relative max-w-2xl">
          <Reveal>
            <Eyebrow className="text-aqua-300">Class gallery</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              See real classes in the water.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-aqua-100/85">
              Every clip below is a real moment from an IMswimming lesson, posted to
              our Instagram and TikTok. Tap any tile to watch on the original
              platform, or follow along for new sessions every week.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={siteConfig.contact.instagram} variant="secondary" size="md">
                <InstagramIcon className="h-4 w-4" />
                {siteConfig.contact.instagramHandle}
              </Button>
              <Button href={siteConfig.contact.tiktok} variant="secondary" size="md">
                <TiktokIcon className="h-4 w-4" />
                {siteConfig.contact.tiktokHandle}
              </Button>
            </div>
          </Reveal>
        </Container>
        <div className="absolute inset-x-0 bottom-0">
          <WaveDivider color="var(--surface)" />
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <GalleryGrid />
        </Container>
      </section>

      <section className="bg-cream-100 py-16 dark:bg-navy-950 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              Want to see your swimmer&apos;s next milestone here?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" />
              Book a class on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
