import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { showcasePhotos } from "@/lib/photo-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export function PhotoShowcase() {
  return (
    <Section tone="cream" className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sun-400/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl"
      />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>In the water together</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              Real classes, real moments with Coach Mary.
            </h2>
            <p className="mt-3 text-ink-900/75 dark:text-aqua-100/75">
              Straight from our own pool days — babies, toddlers, kids, and adults
              building confidence one splash at a time.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="md">
              <MessageCircle className="h-4 w-4" />
              Join the next class
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {showcasePhotos.map((photo) => (
            <Reveal key={photo.src} as="li" className="group relative list-none">
              <div className="relative aspect-square overflow-hidden rounded-xl shadow-soft">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 16vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/5 to-transparent p-2">
                  <p className="font-display text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
        <p className="mt-6 text-xs text-ink-900/50 dark:text-aqua-100/50">
          Photos from IMswimming&apos;s own class days — see CLAUDE.md for the note on
          refreshing these with new photography.
        </p>
      </Container>
    </Section>
  );
}
