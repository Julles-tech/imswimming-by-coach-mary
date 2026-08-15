import type { Metadata } from "next";
import { FinalCta } from "@/components/home/final-cta";
import { GalleryTeaser } from "@/components/home/gallery-teaser";
import { Hero } from "@/components/home/hero";
import { OfferBanner } from "@/components/home/offer-banner";
import { PhotoShowcase } from "@/components/home/photo-showcase";
import { ServicesOverview } from "@/components/home/services-overview";
import { SocialProof } from "@/components/home/social-proof";
import { UspSection } from "@/components/home/usp-section";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "IMswimming by Coach Mary | Swim Lessons in Oud Metha, Dubai",
  description:
    "I'm Coach Mary. I teach Baby & Me, private, semi-private, and group swim lessons in Oud Metha, Dubai — 17 years of certified, safety-first coaching, with home-pool lessons available. Message me on WhatsApp.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <UspSection />
      <PhotoShowcase />
      <ServicesOverview />
      <OfferBanner />
      <SocialProof />
      <GalleryTeaser />
      <FinalCta />
    </>
  );
}
