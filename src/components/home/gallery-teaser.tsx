import { ArrowRight, Play } from "lucide-react";
import { InstagramIcon, TiktokIcon } from "@/components/icons/social-icons";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { galleryItems } from "@/lib/gallery-data";

export function GalleryTeaser() {
  const preview = galleryItems.slice(0, 4);

  return (
    <Section tone="surface" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <Eyebrow>In the water with us</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 dark:text-white sm:text-4xl">
              See real classes from our Instagram &amp; TikTok.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/gallery" variant="outline" size="md">
              Watch full gallery
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {preview.map((item) => (
            <Reveal key={item.title} as="li" className="list-none">
              <a
                href={item.platform === "instagram" ? "https://www.instagram.com" : "https://www.tiktok.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] shadow-soft"
                style={{ background: item.gradient }}
              >
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                  {item.platform === "instagram" ? (
                    <InstagramIcon className="h-4 w-4 text-white" />
                  ) : (
                    <TiktokIcon className="h-4 w-4 text-white" />
                  )}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
                    <Play className="h-6 w-6 fill-navy-900 text-navy-900" />
                  </div>
                </div>
                <p className="relative bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                  {item.title}
                </p>
              </a>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
