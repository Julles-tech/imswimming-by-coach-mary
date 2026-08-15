import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { showcasePhotos } from "@/lib/photo-data";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

// Bento placement for the 5 non-featured tiles, in order: a column beside
// the feature photo, then a row underneath — see the grid comment below.
const ACCENT_PLACEMENT = [
  "md:col-start-3 md:row-start-1",
  "md:col-start-3 md:row-start-2",
  "md:col-start-1 md:row-start-3",
  "md:col-start-2 md:row-start-3",
  "md:col-start-3 md:row-start-3",
];

export function PhotoShowcase() {
  const featured = showcasePhotos.find((p) => p.featured) ?? showcasePhotos[0];
  const accents = showcasePhotos.filter((p) => p !== featured);

  return (
    <Section tone="cream" className="relative overflow-hidden py-16 sm:py-24">
      <div
        aria-hidden
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sun-400/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* Bento: a featured tile (2x2) with a 2-tile column beside it and a
              3-tile row beneath — a 3x3 grid on md+, a simple stack on mobile.
              Pinned to the left column on desktop via explicit col-start. */}
          <RevealGroup className="order-2 mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:grid-rows-3 lg:order-none lg:col-start-1 lg:row-start-1 lg:max-w-none">
            <Reveal
              as="li"
              className="group relative col-span-2 list-none overflow-hidden rounded-2xl shadow-soft aspect-[16/10] md:aspect-auto md:col-span-2 md:row-span-2 md:col-start-1 md:row-start-1"
            >
              <Image
                src={featured.src}
                alt={featured.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 44vw, 90vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={false}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-4">
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  {featured.caption}
                </p>
              </div>
            </Reveal>

            {accents.map((photo, i) => (
              <Reveal
                key={photo.src}
                as="li"
                className={`group relative list-none overflow-hidden rounded-2xl shadow-soft ${
                  i === accents.length - 1
                    ? "col-span-2 aspect-[21/9] md:col-span-1 md:aspect-square"
                    : "aspect-square"
                } ${ACCENT_PLACEMENT[i] ?? ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 14vw, (min-width: 768px) 20vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/5 to-transparent p-2.5">
                  <p className="font-display text-xs font-bold leading-tight text-white">
                    {photo.caption}
                  </p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>

          <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1">
            <Reveal className="max-w-xl">
              <Eyebrow>In the water together</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
                Real classes, real moments — no one standing in for anyone.
              </h2>
              <p className="mt-3 text-ink-900/75 dark:text-aqua-100/75">
                These are straight from my own pool days — babies, toddlers, kids,
                and adults, all building confidence one splash at a time.
              </p>
              <p className="mt-4 text-ink-900/75 dark:text-aqua-100/75">
                No stock photography here, and no stand-ins — every face you see is a
                real student of mine, caught mid-lesson. I could tell you trust is
                built slowly, but it&apos;s easier to just show you: a toddler who
                stopped crying at the water&apos;s edge, an adult beginner floating on
                her back for the first time in years. Seventeen years in, I&apos;ve
                learned that trust comes from one unhurried lesson at a time — never
                on anyone&apos;s timeline but the swimmer&apos;s own.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="md">
                <MessageCircle className="h-4 w-4" />
                Join the next class
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
