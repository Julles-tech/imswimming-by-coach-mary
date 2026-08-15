export type FaqItem = { question: string; answer: string };

export const faqCategories: { category: string; items: FaqItem[] }[] = [
  {
    category: "Getting started",
    items: [
      {
        question: "How do I book a class?",
        answer:
          "Message me on WhatsApp with your child's (or your own) age and swimming experience, and I'll recommend the right class myself and confirm a time. It's the fastest way to reach me and get a straight answer, not an automated one.",
      },
      {
        question: "What age can my child start?",
        answer:
          "I start Baby & Me from 6 months. Solo lessons — Private, Semi-Private, or Group — usually begin around age 3, once a child can follow simple instructions in the water.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "It depends on the class type, format, and location — my Oud Metha pool or your home pool. Message me on WhatsApp and I'll give you a personal quote. Right now, registration is 60 AED, 55% off the usual 130 AED, for a limited time.",
      },
      {
        question: "Do you offer a trial class?",
        answer:
          "Ask me on WhatsApp — it depends on my current schedule, but I'm always happy to talk through the right starting point with you before you commit to anything.",
      },
    ],
  },
  {
    category: "Safety & comfort",
    items: [
      {
        question: "How do you handle nervous or fearful swimmers?",
        answer:
          "I pace every class to the swimmer in front of me, not a fixed script. If a swimmer is fearful, we simply move slower — that's by design. Trust and comfort always come before technique, with me.",
      },
      {
        question: "Are you a certified instructor?",
        answer:
          "Yes. I'm a certified swimming instructor with infant and toddler aquatics certification, First Aid & CPR certification, and 17 years of experience teaching every age group, from babies to competitive squads.",
      },
      {
        question: "What safety measures are in place during lessons?",
        answer:
          "I keep class sizes small, I stay within the swimmer's demonstrated comfort zone at every step, and I'm First Aid & CPR certified. I match water depth and support to each swimmer's ability the entire time.",
      },
    ],
  },
  {
    category: "Logistics",
    items: [
      {
        question: "Where are classes held?",
        answer:
          "My home base is Oud Metha, Dubai. I also offer home-pool lessons — I'll travel to your building or community pool anywhere in Dubai for Private and Semi-Private classes.",
      },
      {
        question: "What should we bring to class?",
        answer:
          "Swimwear, a towel, and — for babies — a swim diaper. Goggles and a swim cap are welcome but not required for beginners; I'll let you know if your class needs anything specific.",
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "I ask for at least 24 hours' notice to reschedule a session. Message me on WhatsApp as early as you can if your plans change, and I'll find a new time that works.",
      },
      {
        question: "Do you teach adults?",
        answer:
          "Yes — adults are very welcome, whether it's your first time in the water or you're refining stroke technique. I also run a ladies-only group for anyone who'd prefer it.",
      },
    ],
  },
];
