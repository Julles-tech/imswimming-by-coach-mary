export type FaqItem = { question: string; answer: string };

export const faqCategories: { category: string; items: FaqItem[] }[] = [
  {
    category: "Getting started",
    items: [
      {
        question: "How do I book a class?",
        answer:
          "Message us on WhatsApp with your child's (or your own) age and swimming experience, and Coach Mary will recommend the right class and confirm a time. It's the fastest way to reach us and get a straight answer.",
      },
      {
        question: "What age can my child start?",
        answer:
          "Baby & Me starts from 6 months. Solo lessons (Private, Semi-Private, or Group) typically start around age 3, once a child can follow simple instructions in the water.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "Pricing depends on class type, format, and location (our Oud Metha pool or your home pool). Message us on WhatsApp for a personalized quote. Registration is currently 60 AED, 55% off the usual 130 AED, for a limited time.",
      },
      {
        question: "Do you offer a trial class?",
        answer:
          "Ask us on WhatsApp — availability depends on the current schedule, but we're always happy to talk through the right starting point before you commit.",
      },
    ],
  },
  {
    category: "Safety & comfort",
    items: [
      {
        question: "How do you handle nervous or fearful swimmers?",
        answer:
          "Every class is paced to the swimmer in front of Coach Mary, not a fixed script. Fearful swimmers move slower by design — trust and comfort always come before technique.",
      },
      {
        question: "Is Coach Mary certified?",
        answer:
          "Yes. Coach Mary is a certified swimming instructor with infant and toddler aquatics certification, First Aid & CPR certification, and 17 years of teaching experience across every age group, from babies to competitive squads.",
      },
      {
        question: "What safety measures are in place during lessons?",
        answer:
          "Class sizes are capped, every session stays within the swimmer's demonstrated comfort zone, and Coach Mary is First Aid & CPR certified. Water depth and support are matched to each swimmer's ability at all times.",
      },
    ],
  },
  {
    category: "Logistics",
    items: [
      {
        question: "Where are classes held?",
        answer:
          "Our home base is Oud Metha, Dubai. We also offer home-pool lessons — Coach Mary travels to your building or community pool across Dubai for Private and Semi-Private classes.",
      },
      {
        question: "What should we bring to class?",
        answer:
          "Swimwear, a towel, and (for babies) a swim diaper. Goggles and a swim cap are welcome but not required for beginners — Coach Mary will let you know if anything specific is needed for your class.",
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "We ask for at least 24 hours' notice to reschedule a session. Message us on WhatsApp as early as possible if your plans change and we'll find a new time.",
      },
      {
        question: "Do you teach adults?",
        answer:
          "Yes — adults are very welcome, whether it's your first time in the water or you're working on stroke technique. A ladies-only group option is available for those who prefer it.",
      },
    ],
  },
];
