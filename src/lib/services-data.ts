export type ServiceDetail = {
  slug: string;
  name: string;
  shortName: string;
  ageRange: string;
  format: string;
  icon: "baby" | "user" | "users" | "users-round";
  tagline: string;
  description: string;
  highlights: string[];
  idealFor: string[];
  curriculum: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const services: ServiceDetail[] = [
  {
    slug: "baby-and-me",
    name: "Baby & Me",
    shortName: "Baby & Me",
    ageRange: "6 months – 3 years",
    format: "Parent + child, in the water together",
    icon: "baby",
    tagline: "You're in the water with me — I'll teach you both, together.",
    description:
      "This is the class I love opening every week with. You're in the water beside your baby the whole time, and I teach you as much as I teach them — how to hold, how to support, how to read what your little one is telling you. We use songs, floats, and gentle submersions to build trust before we ever chase a skill. For a lot of families, this is where a lifetime of water confidence quietly begins.",
    highlights: [
      "You stay in the water with your child, the entire class",
      "I focus on comfort, breath, and trust — not laps or technique",
      "Songs and games keep it playful, never pressured",
      "Shallow, safe, and paced entirely to your baby's mood that day",
    ],
    idealFor: [
      "A baby or toddler's very first time in the water",
      "Parents who want to learn safe in-water handling for themselves",
      "Building comfort before moving into solo lessons later",
    ],
    curriculum: [
      {
        title: "Water comfort & trust",
        description:
          "Gentle entries and face-splashing games, and holds that help your baby relax instead of tense up in my arms and yours.",
      },
      {
        title: "Assisted floating",
        description:
          "I support your baby through back and front floats so they start to feel how water actually holds them up.",
      },
      {
        title: "Guided submersions",
        description:
          "I only introduce cue-based dips once I can see your baby is ready — always at their pace, never mine.",
      },
      {
        title: "Parent coaching",
        description:
          "You'll leave knowing how to safely support your child in any pool, not just in our lessons together.",
      },
    ],
    faqs: [
      {
        question: "Does my baby need to be able to hold their head up?",
        answer:
          "Yes — I like to start once a baby has good head control, usually around 6 months. Message me on WhatsApp and I'll help you figure out if they're ready.",
      },
      {
        question: "What should we bring?",
        answer:
          "A swim diaper, a favourite floating toy, and a towel. I'll let you know if your specific pool needs anything else.",
      },
    ],
  },
  {
    slug: "private-classes",
    name: "Private Classes",
    shortName: "Private",
    ageRange: "3 years – adult",
    format: "1-on-1 with me",
    icon: "user",
    tagline: "My full attention, your pace, your schedule.",
    description:
      "If you want the fastest, most personal way to build real swimming skill, this is it. Every minute of a private lesson is built around one swimmer — your child, your teen, or you — so I can correct technique in real time, work around a specific fear at a pace that actually feels comfortable, and push toward a goal that matters to you, whether that's beating a personal best or simply feeling safe in deep water for the first time. I teach private lessons at my Oud Metha pool, or I'll come to yours.",
    highlights: [
      "100% of my attention on one swimmer, the whole lesson",
      "Flexible scheduling around school, work, or travel",
      "I'll come to your home or community pool anywhere in Dubai",
      "My first choice for fearful swimmers or focused skill-building",
    ],
    idealFor: [
      "Nervous or fearful swimmers who need individual pacing",
      "Competitive swimmers refining stroke technique",
      "Busy families who need real scheduling flexibility",
      "Adults learning to swim for the first time",
    ],
    curriculum: [
      {
        title: "Assessment & goal setting",
        description:
          "In our first session, I get an honest read on comfort and skill level, then build a plan around what you actually want to achieve.",
      },
      {
        title: "Technique correction",
        description:
          "Real-time feedback on stroke, breathing, and body position — the kind of detail a group class simply can't offer.",
      },
      {
        title: "Confidence milestones",
        description:
          "I celebrate every clear step forward with you, from a first unassisted float to a full set of laps.",
      },
      {
        title: "Home-pool option",
        description:
          "I'll travel to your building's pool so lessons fit around your family's routine, not the other way around.",
      },
    ],
    faqs: [
      {
        question: "Can private lessons happen at our building's pool?",
        answer:
          "Yes — this is one of the things families ask me for most. Message me your area and pool access details and I'll confirm I can make it work.",
      },
      {
        question: "How fast will my child progress?",
        answer:
          "Every swimmer moves at their own pace, but I find private lessons move faster than group classes simply because the coaching is fully built around one person. I'll give you an honest read after our first session together.",
      },
    ],
  },
  {
    slug: "semi-private-classes",
    name: "Semi-Private Classes",
    shortName: "Semi-Private",
    ageRange: "3 years – adult",
    format: "2–3 swimmers, shared coaching",
    icon: "users",
    tagline: "Personal attention, shared with a sibling or a friend.",
    description:
      "I pair 2–3 swimmers of a similar age and level — often siblings or close friends — so they get attention that's close to private, at a more accessible price. It's a lovely middle ground for swimmers who want real technique coaching but also enjoy having a familiar face in the water beside them.",
    highlights: [
      "A small group of 2–3 swimmers, matched by age and level",
      "More individual coaching time than a standard group class",
      "A comfortable option for siblings or best friends",
      "Available at my Oud Metha pool or your own home pool",
    ],
    idealFor: [
      "Siblings who want to learn together",
      "Friends who feel more confident with company",
      "Families who want personalized coaching at a lower cost than private",
    ],
    curriculum: [
      {
        title: "Level matching",
        description:
          "I group swimmers of similar comfort and ability so no one is held back, and no one is left behind.",
      },
      {
        title: "Shared drills, individual feedback",
        description:
          "Swimmers work through the same drills while I give each one their own specific corrections.",
      },
      {
        title: "Friendly accountability",
        description:
          "Swimming alongside a sibling or friend tends to build confidence and keep motivation high, week after week.",
      },
    ],
    faqs: [
      {
        question: "Can we choose who our child is paired with?",
        answer:
          "Yes. Semi-private classes are usually booked as a pair or trio you choose yourself — most often siblings or classmates.",
      },
      {
        question: "What if we don't have a second swimmer to pair with?",
        answer:
          "Message me on WhatsApp — I can often match your child with another swimmer of a similar age and level.",
      },
    ],
  },
  {
    slug: "group-classes",
    name: "Group Classes",
    shortName: "Group",
    ageRange: "4 years – adult",
    format: "Small groups, up to 6 swimmers",
    icon: "users-round",
    tagline: "Structured lessons that build skill and confidence together.",
    description:
      "Group classes bring together swimmers of a similar age and level for a lesson that's equal parts skill-building and genuine fun. I keep the groups small so every swimmer still gets individual correction from me, while the social energy of learning alongside peers keeps kids motivated — and, honestly, keeps adults showing up too. I also run a ladies-only adult group for swimmers who'd prefer a more private setting.",
    highlights: [
      "Small groups (up to 6) so no swimmer gets lost in the crowd",
      "A structured curriculum, from first strokes to endurance sets",
      "Toddler, kids', and adult group options",
      "A ladies-only adult group, available on request",
    ],
    idealFor: [
      "Kids who thrive with peers and a little friendly competition",
      "Adults building fitness or finally learning to swim, in a supportive setting",
      "Families looking for a consistent weekly routine",
    ],
    curriculum: [
      {
        title: "Toddler groups (4–6 years)",
        description:
          "Water confidence, floating, and the foundations of independent movement, all taught through games.",
      },
      {
        title: "Kids' groups (7–14 years)",
        description:
          "Stroke technique from beginner through advanced, with a clear sense of progression at every level.",
      },
      {
        title: "Adult groups (15+)",
        description:
          "Beginner-friendly instruction, with a ladies-only option, focused on comfort, technique, and fitness.",
      },
    ],
    faqs: [
      {
        question: "How many swimmers are in a group?",
        answer:
          "I cap group classes at 6 swimmers so I can still give everyone real, individual attention.",
      },
      {
        question: "Is the ladies-only group really just women?",
        answer:
          "Yes — it's a private, comfortable setting with only female swimmers and me, and it's especially popular with beginners.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
