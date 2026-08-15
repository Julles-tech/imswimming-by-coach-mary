export const siteConfig = {
  name: "IMswimming by Coach Mary",
  shortName: "IMswimming",
  tagline: "Swim lessons Dubai families trust",
  description:
    "I'm Coach Mary, and I've spent 17 years teaching swimmers of every age in Oud Metha, Dubai — from a baby's first splash to an adult's first full lap. Safety-first, always at your pace, and genuinely fun.",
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
      "I also teach at home pools across Dubai — I'm happy to come to your building or community pool.",
  },

  contact: {
    phoneDisplay: "+971 56 116 2634",
    phoneE164: "+971561162634",
    whatsappNumber: "971561162634",
    email: "hello@imswimming.ae",
    instagram: "https://www.instagram.com/imswimming_coachmary/",
    instagramHandle: "@imswimming_coachmary",
    tiktok: "https://www.tiktok.com/@imswimming_coachmary?_r=1&_t=ZS-98tu0j9Po4j",
    tiktokHandle: "@imswimming_coachmary",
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
    ctaNote: "Terms and conditions apply — message me on WhatsApp and I'll get you booked in.",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hi Coach Mary! I'd like to know more about IMswimming classes.";
