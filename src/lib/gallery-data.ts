export type GalleryItem = {
  title: string;
  platform: "instagram" | "tiktok";
  category: "Baby & Me" | "Private" | "Semi-Private" | "Group" | "Adult";
  gradient: string;
  // Thumbnail borrowed from IMswimming's own photo set (src/lib/photo-data.ts)
  // as a stand-in until each post's real cover frame is available.
  thumbnail: { src: string; alt: string };
};

// TODO: Replace with real embedded Instagram/TikTok posts once permalinks are provided.
// Each tile currently links out to the platform profile — see CLAUDE.md placeholders list.
export const galleryItems: GalleryItem[] = [
  {
    title: "First face splash — Baby & Me",
    platform: "instagram",
    category: "Baby & Me",
    gradient: "linear-gradient(160deg, #00aeef 0%, #003568 100%)",
    thumbnail: {
      src: "/photos/baby-and-me-class.webp",
      alt: "A mother holding her smiling baby in the pool during a Baby & Me class",
    },
  },
  {
    title: "Independent floating milestone",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #6acff6 0%, #0f5a9e 100%)",
    thumbnail: {
      src: "/photos/coach-with-toddler.webp",
      alt: "Coach Mary smiling in the water with a toddler holding a clownfish toy",
    },
  },
  {
    title: "Sibling semi-private freestyle drills",
    platform: "instagram",
    category: "Semi-Private",
    gradient: "linear-gradient(160deg, #ffc600 0%, #ef3f6c 55%, #0a4a86 100%)",
    thumbnail: {
      src: "/photos/kids-group-class.webp",
      alt: "A group of children in goggles lined up at the pool edge during a lesson",
    },
  },
  {
    title: "Group class relay day",
    platform: "tiktok",
    category: "Group",
    gradient: "linear-gradient(160deg, #a9e4fa 0%, #001d3d 100%)",
    thumbnail: {
      src: "/photos/coach-with-kids-floats.webp",
      alt: "Coach Mary in the pool with three young students wearing arm floats and goggles",
    },
  },
  {
    title: "Ladies-only group: first lap",
    platform: "instagram",
    category: "Adult",
    gradient: "linear-gradient(160deg, #0672a6 0%, #003568 100%)",
    thumbnail: {
      src: "/photos/ladies-group-class.webp",
      alt: "Three adult women smiling together in the pool during a ladies' group class",
    },
  },
  {
    title: "Toddler water-confidence games",
    platform: "instagram",
    category: "Baby & Me",
    gradient: "linear-gradient(160deg, #f69ca6 0%, #ef3f6c 55%, #003568 100%)",
    thumbnail: {
      src: "/photos/coach-with-toddler.webp",
      alt: "Coach Mary smiling in the water with a toddler holding a clownfish toy",
    },
  },
  {
    title: "Home-pool private lesson recap",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #00aeef 0%, #0a4a86 100%)",
    thumbnail: {
      src: "/photos/adult-swimmer-action.webp",
      alt: "An adult swimmer mid-stroke during a lesson",
    },
  },
  {
    title: "Beginner to backstroke in 6 weeks",
    platform: "instagram",
    category: "Group",
    gradient: "linear-gradient(160deg, #ffe066 0%, #ef3f6c 60%, #0f5a9e 100%)",
    thumbnail: {
      src: "/photos/kids-group-class.webp",
      alt: "A group of children in goggles lined up at the pool edge during a lesson",
    },
  },
];
