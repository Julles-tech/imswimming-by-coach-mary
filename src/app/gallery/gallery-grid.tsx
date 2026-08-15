"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { InstagramIcon, TiktokIcon } from "@/components/icons/social-icons";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { galleryItems, type GalleryItem } from "@/lib/gallery-data";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const categories: Array<GalleryItem["category"] | "All"> = [
  "All",
  "Baby & Me",
  "Private",
  "Semi-Private",
  "Group",
  "Adult",
];

export function GalleryGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered =
    active === "All" ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors",
              active === cat
                ? "bg-navy-900 text-white dark:bg-aqua-400 dark:text-navy-950"
                : "bg-aqua-100 text-navy-800 hover:bg-aqua-200 dark:bg-navy-800 dark:text-aqua-100 dark:hover:bg-navy-700"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <RevealGroup className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {filtered.map((item) => (
          <Reveal key={item.title} as="li" className="list-none">
            <a
              href={item.platform === "instagram" ? siteConfig.contact.instagram : siteConfig.contact.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] shadow-soft"
              style={{ background: item.gradient }}
            >
              <Image
                src={item.thumbnail.src}
                alt={item.thumbnail.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
              />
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
    </div>
  );
}
