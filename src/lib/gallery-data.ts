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
    gradient: "linear-gradient(160deg, #00aeef 0%, #003568 100%)",
  },
  {
    title: "Independent floating milestone",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #6acff6 0%, #0f5a9e 100%)",
  },
  {
    title: "Sibling semi-private freestyle drills",
    platform: "instagram",
    category: "Semi-Private",
    gradient: "linear-gradient(160deg, #ffc600 0%, #ef3f6c 55%, #0a4a86 100%)",
  },
  {
    title: "Group class relay day",
    platform: "tiktok",
    category: "Group",
    gradient: "linear-gradient(160deg, #a9e4fa 0%, #001d3d 100%)",
  },
  {
    title: "Ladies-only group: first lap",
    platform: "instagram",
    category: "Adult",
    gradient: "linear-gradient(160deg, #0672a6 0%, #003568 100%)",
  },
  {
    title: "Toddler water-confidence games",
    platform: "instagram",
    category: "Baby & Me",
    gradient: "linear-gradient(160deg, #f69ca6 0%, #ef3f6c 55%, #003568 100%)",
  },
  {
    title: "Home-pool private lesson recap",
    platform: "tiktok",
    category: "Private",
    gradient: "linear-gradient(160deg, #00aeef 0%, #0a4a86 100%)",
  },
  {
    title: "Beginner to backstroke in 6 weeks",
    platform: "instagram",
    category: "Group",
    gradient: "linear-gradient(160deg, #ffe066 0%, #ef3f6c 60%, #0f5a9e 100%)",
  },
];
