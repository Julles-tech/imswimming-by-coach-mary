export type ShowcasePhoto = {
  src: string;
  alt: string;
  caption: string;
  featured?: boolean;
};

// Real photos from IMswimming's own Instagram promo kit (docs/brand-reference).
// Temporary — swap for fresh, individually shot photography when available.
export const showcasePhotos: ShowcasePhoto[] = [
  {
    src: "/photos/coach-with-kids-floats.webp",
    alt: "Coach Mary in the pool with three young students wearing arm floats and goggles",
    caption: "Coach Mary with a kids' group class",
    featured: true,
  },
  {
    src: "/photos/coach-with-toddler.webp",
    alt: "Coach Mary smiling in the water with a toddler holding a clownfish toy",
    caption: "Water-confidence play with a toddler",
  },
  {
    src: "/photos/baby-and-me-class.webp",
    alt: "A mother holding her smiling baby in the pool during a Baby & Me class",
    caption: "A Baby & Me class in session",
  },
  {
    src: "/photos/kids-group-class.webp",
    alt: "A group of children in goggles lined up at the pool edge during a lesson",
    caption: "Kids' group class at the pool wall",
  },
  {
    src: "/photos/ladies-group-class.webp",
    alt: "Three adult women smiling together in the pool during a ladies' group class",
    caption: "Ladies-only adult group class",
  },
  {
    src: "/photos/adult-swimmer-action.webp",
    alt: "An adult swimmer mid-stroke during a lesson",
    caption: "Adult stroke technique in action",
  },
];
