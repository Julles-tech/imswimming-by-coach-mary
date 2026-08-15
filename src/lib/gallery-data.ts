export type GalleryItem = {
  title: string;
  platform: "instagram" | "tiktok";
  category: "Baby & Me" | "Private" | "Semi-Private" | "Group" | "Adult";
  gradient: string;
};

// TODO: Replace with real embedded Instagram/TikTok posts once permalinks are provided.
// Each tile currently links out to the platform profile — see CLAUDE.md placeholders list.
export const galleryItems: GalleryItem[] = [
  {
    title: "First face splash — Baby & Me",
    platform: "instagram",
    category: "Baby & Me",
    gradient: "linear-gradient(160deg, #3fa9e0 0%, #0a2c47 100%)",
  },
  {
    title: "Independent floating milestone",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #4fc1e9 0%, #134a73 100%)",
  },
  {
    title: "Sibling semi-private freestyle drills",
    platform: "instagram",
    category: "Semi-Private",
    gradient: "linear-gradient(160deg, #f5b942 0%, #0e3a5c 100%)",
  },
  {
    title: "Group class relay day",
    platform: "tiktok",
    category: "Group",
    gradient: "linear-gradient(160deg, #7fd8f2 0%, #071c2e 100%)",
  },
  {
    title: "Ladies-only group: first lap",
    platform: "instagram",
    category: "Adult",
    gradient: "linear-gradient(160deg, #1c77ae 0%, #0a2c47 100%)",
  },
  {
    title: "Toddler water-confidence games",
    platform: "instagram",
    category: "Baby & Me",
    gradient: "linear-gradient(160deg, #d9483a 0%, #0a2c47 100%)",
  },
  {
    title: "Home-pool private lesson recap",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #3fa9e0 0%, #0e3a5c 100%)",
  },
  {
    title: "Beginner to backstroke in 6 weeks",
    platform: "instagram",
    category: "Group",
    gradient: "linear-gradient(160deg, #f8cb6e 0%, #134a73 100%)",
  },
];
