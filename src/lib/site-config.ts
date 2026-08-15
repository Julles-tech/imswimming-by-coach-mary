export const siteConfig = {
  name: "IMswimming by Coach Mary",
  shortName: "IMswimming",
  tagline: "Swim lessons Dubai families trust",
  description:
    "One-on-one and small-group swim lessons in Oud Metha, Dubai, for babies through adults. 17 years of certified coaching from Coach Mary — safety-first, confidence-building, and fun from the very first splash.",
  url: "https://www.imswimming.ae",
  locale: "en-AE",

  founder: {
    name: "Coach Mary Bernardo",
    role: "Founder & Head Swim Coach",
    yearsExperience: 17,
    credentials: [
      "Certified Swimming Instructor",
      "Infant & Toddler Aquatics Certified",
      "First Aid & CPR Certified",
      "17 years teaching babies through adults",
    ],
  },

  location: {
    area: "Oud Metha",
    city: "Dubai",
    country: "United Arab Emirates",
    full: "Oud Metha, Dubai, UAE",
    serviceNote:
      "Home-pool lessons available across Dubai — we bring the class to your building or community pool.",
  },

  contact: {
    phoneDisplay: "+971 56 116 2634",
    phoneE164: "+971561162634",
    whatsappNumber: "971561162634",
    email: "hello@imswimming.ae",
    instagram: "https://www.instagram.com/imswimming.bycoachmary",
    instagramHandle: "@imswimming.bycoachmary",
    tiktok: "https://www.tiktok.com/@imswimming.bycoachmary",
    tiktokHandle: "@imswimming.bycoachmary",
  },

  hours: [
    { day: "Saturday – Thursday", time: "9:00 AM – 8:00 PM" },
    { day: "Friday", time: "By appointment" },
  ],

  offer: {
    headline: "55% off",
    detail: "Registration is just 60 AED (down from 130 AED) for a limited time.",
    priceNow: "60",
    priceWas: "130",
    currency: "AED",
    ctaNote: "Terms and conditions apply. Message us on WhatsApp to lock in your spot.",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hi Coach Mary! I'd like to know more about IMswimming classes.";
