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
    tagline: "Gentle water bonding for your little one's very first splashes.",
    description:
      "Baby & Me is a parent-in-the-water class built around trust, not technique. Coach Mary guides you through songs, floats, and gentle submersions that help your baby feel safe in water while you learn exactly how to hold, support, and read your child in the pool. It's often a family's very first step toward lifelong water confidence.",
    highlights: [
      "Parent stays in the water the whole class",
      "Focus on comfort, breath control, and trust — not laps",
      "Songs and games keep sessions playful and pressure-free",
      "Safe, shallow, and paced entirely to your baby's comfort",
    ],
    idealFor: [
      "First-time water exposure for babies and toddlers",
      "Parents who want to learn safe in-water handling themselves",
      "Building comfort before starting solo lessons",
    ],
    curriculum: [
      {
        title: "Water comfort & trust",
        description:
          "Gentle entries, face-splashing games, and holds that help your baby relax instead of tense up.",
      },
      {
        title: "Assisted floating",
        description:
          "Supported back and front floats so babies begin to feel how water holds them up.",
      },
      {
        title: "Guided submersions",
        description:
          "Cue-based dips introduced only once your baby is ready, always at their pace.",
      },
      {
        title: "Parent coaching",
        description:
          "You'll leave knowing how to safely support your child in any pool, not just in class.",
      },
    ],
    faqs: [
      {
        question: "Does my baby need to be able to hold their head up?",
        answer:
          "Yes — we start once a baby has good head control, typically from around 6 months. Message us on WhatsApp and we'll confirm they're ready.",
      },
      {
        question: "What should we bring?",
        answer:
          "A swim diaper, a favorite floating toy, and a towel. Coach Mary will let you know if anything else is needed for your pool.",
      },
    ],
  },
  {
    slug: "private-classes",
    name: "Private Classes",
    shortName: "Private",
    ageRange: "3 years – adult",
    format: "1-on-1 with Coach Mary",
    icon: "user",
    tagline: "Fully personalized coaching, at your pace, on your schedule.",
    description:
      "Private lessons are the fastest way to build real swimming skill. Every minute of the class is built around one swimmer — your child, your teen, or you — so Coach Mary can correct technique in real time, work around fears at a comfortable pace, and push toward specific goals like beating a personal best or finally feeling safe in deep water. Private classes can be booked at our Oud Metha pool or at your own building's pool.",
    highlights: [
      "100% of the coach's attention on one swimmer",
      "Flexible scheduling around school, work, or travel",
      "Available at your home or community pool in Dubai",
      "Best option for fearful swimmers or focused skill-building",
    ],
    idealFor: [
      "Nervous or fearful swimmers who need individual pacing",
      "Competitive swimmers refining stroke technique",
      "Busy families who want scheduling flexibility",
      "Adults learning to swim for the first time",
    ],
    curriculum: [
      {
        title: "Assessment & goal setting",
        description:
          "Coach Mary evaluates comfort and skill level in the first session and builds a plan around your goals.",
      },
      {
        title: "Technique correction",
        description:
          "Real-time feedback on stroke, breathing, and body position — the detail group classes can't offer.",
      },
      {
        title: "Confidence milestones",
        description:
          "Clear, celebrated progress markers, from first unassisted float to full stroke sets.",
      },
      {
        title: "Home-pool option",
        description:
          "Coach Mary travels to your building's pool so lessons fit around your family's routine.",
      },
    ],
    faqs: [
      {
        question: "Can private lessons happen at our building's pool?",
        answer:
          "Yes — this is one of our most requested options. Message us your area and pool access details and we'll confirm availability.",
      },
      {
        question: "How fast will my child progress?",
        answer:
          "Every swimmer is different, but private lessons typically move faster than group classes because coaching is fully individualized. Coach Mary will give you an honest read after the first session.",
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
    tagline: "Personal attention, shared with a sibling or friend.",
    description:
      "Semi-private classes pair 2–3 swimmers of similar age and level — often siblings or close friends — so they get near-private attention at a more accessible price. It's a great middle ground for swimmers who want real technique coaching but also enjoy having a familiar face beside them in the water.",
    highlights: [
      "Small group of 2–3 swimmers matched by age and level",
      "More individual coaching time than a standard group class",
      "A comfortable option for siblings or best friends",
      "Available at our Oud Metha pool or your home pool",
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
          "We group swimmers of similar comfort and ability so no one is held back or left behind.",
      },
      {
        title: "Shared drills, individual feedback",
        description:
          "Swimmers work through the same drills while Coach Mary gives each one specific corrections.",
      },
      {
        title: "Friendly accountability",
        description:
          "Swimming alongside a sibling or friend builds confidence and keeps motivation high.",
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
          "Message us on WhatsApp — we can sometimes match your child with another swimmer of a similar age and level.",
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
    tagline: "Structured, social lessons that build skill and confidence together.",
    description:
      "Group classes bring together swimmers of a similar age and level for a structured lesson that's equal parts skill-building and fun. Small group sizes mean every swimmer still gets individual correction, while the social energy of learning alongside peers keeps kids motivated — and keeps adults showing up. A ladies-only adult group is available for swimmers who prefer a more private setting.",
    highlights: [
      "Small groups (up to 6) so no swimmer gets lost in the crowd",
      "Structured curriculum from first strokes to endurance sets",
      "Toddler, kids', and adult group options",
      "Ladies-only adult group available on request",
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
          "Water confidence, floating, and the foundations of independent movement, taught through games.",
      },
      {
        title: "Kids' groups (7–14 years)",
        description:
          "Stroke technique from beginner through advanced, with clear level progression.",
      },
      {
        title: "Adult groups (15+)",
        description:
          "Beginner-friendly instruction with a ladies-only option, focused on comfort, technique, and fitness.",
      },
    ],
    faqs: [
      {
        question: "How many swimmers are in a group?",
        answer:
          "We cap group classes at 6 swimmers so Coach Mary can still give everyone individual attention.",
      },
      {
        question: "Is the ladies-only group really just women?",
        answer:
          "Yes — it's a private, comfortable setting with only female swimmers and Coach Mary, popular with beginners.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
