import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { showcasePhotos } from "@/lib/photo-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

export function PhotoShowcase() {
  const [large, ...rest] = showcasePhotos;

  return (
    <Section tone="cream" className="relative overflow-hidden py-20 sm:py-28">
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

        <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 md:grid-rows-3">
          <Reveal
            as="li"
            className="group relative col-span-2 row-span-1 list-none overflow-hidden rounded-[2rem] shadow-soft md:col-span-2 md:row-span-2"
          >
            <div className="relative aspect-[4/3] h-full w-full md:aspect-auto">
              <Image
                src={large.src}
                alt={large.alt}
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-5">
              <p className="font-display text-sm font-bold text-white sm:text-base">
                {large.caption}
              </p>
            </div>
          </Reveal>

          {rest.slice(0, 2).map((photo) => (
            <Reveal
              key={photo.src}
              as="li"
              className="group relative list-none overflow-hidden rounded-[1.5rem] shadow-soft md:col-start-3"
            >
              <div className="relative aspect-square h-full w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-3">
                <p className="font-display text-xs font-bold text-white sm:text-sm">
                  {photo.caption}
                </p>
              </div>
            </Reveal>
          ))}

          {rest.slice(2).map((photo, i) => (
            <Reveal
              key={photo.src}
              as="li"
              className={`group relative list-none overflow-hidden rounded-[1.5rem] shadow-soft md:col-span-1 md:row-start-3 ${
                i === 2 ? "col-span-2" : ""
              }`}
            >
              <div className="relative aspect-square h-full w-full md:aspect-square">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-3">
                <p className="font-display text-xs font-bold text-white sm:text-sm">
                  {photo.caption}
                </p>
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
