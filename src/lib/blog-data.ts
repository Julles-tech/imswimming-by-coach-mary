export type BlogSection = { heading: string; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  coverGradient: string;
  intro: string[];
  sections: BlogSection[];
  closing: string[];
};

// Written in my own voice — these are the questions Dubai parents and adult
// students actually ask me, answered the way I'd answer them in person.
export const blogPosts: BlogPost[] = [
  {
    slug: "when-should-my-child-start-swimming-lessons-in-dubai",
    title: "When Should My Child Start Swimming Lessons in Dubai?",
    description:
      "Coach Mary answers the question Dubai parents ask most: the right age to start swimming lessons, what to expect at each stage, and how to know your child is ready.",
    excerpt:
      "The honest, non-sales-pitch answer to the question I get asked more than any other — plus what actually matters more than age.",
    category: "Getting Started",
    tags: ["baby swimming Dubai", "swim lessons Dubai", "kids swimming age", "toddler swim classes"],
    publishedAt: "2026-01-12",
    readingTime: "6 min read",
    coverGradient: "linear-gradient(160deg, #ffe066 0%, #00aeef 55%, #003568 100%)",
    intro: [
      "I get this question in almost every first message I receive from a new parent: \"What age should my child actually start swimming lessons?\" It's a fair question, and in a city full of pools like Dubai, it's a genuinely important one. So here's my honest answer, not a marketing one.",
    ],
    sections: [
      {
        heading: "The short answer: earlier than most parents think",
        paragraphs: [
          "I start Baby & Me classes from around 6 months — as soon as a baby has good head control. That surprises some parents, who assume 'real' lessons only start once a child can walk or talk. But the earliest classes aren't about teaching a stroke. They're about building comfort in the water before a child is old enough to develop a fear of it.",
          "A baby who spends time being gently held, floated, and splashed in water from 6 months old rarely develops the anxious relationship with pools that I see in some of my older beginner students. That's not a coincidence — it's the whole point of starting early.",
        ],
      },
      {
        heading: "But age is only half the story",
        paragraphs: [
          "What matters just as much as age is temperament and exposure. I've taught 4-year-olds who took to the water instantly and 8-year-olds who needed several sessions just to feel okay having their face wet. Neither is unusual, and neither is a problem — it just means we start from a different place.",
          "For solo lessons — Private, Semi-Private, or Group classes without a parent in the water — I generally look for a child to be around 3 years old and able to follow simple instructions ('blow bubbles', 'kick your feet'). Some 3-year-olds are ready immediately. Others do better easing in through a few more months of Baby & Me first. I'll always tell you honestly which I think fits your child.",
        ],
      },
      {
        heading: "What each stage actually looks like",
        paragraphs: [
          "From 6 months to about 3 years, I keep parents in the water the entire class. We're building trust — through songs, gentle submersions, and floats — not chasing technique. You'll learn as much in these classes as your child does, because you're the one who'll be holding them in every pool for years to come.",
          "From around age 3 onward, once a child is comfortable being in the water without a parent right beside them, we move into proper skill-building: floating, kicking, breath control, and eventually full strokes. I choose Private, Semi-Private, or Group format based on your child's personality — some kids thrive with a bit of peer energy, others do best with my undivided attention.",
        ],
      },
      {
        heading: "The one thing I'd tell every parent",
        paragraphs: [
          "Don't wait for your child to \"grow out of\" a fear of water before starting lessons. In my experience, that fear rarely fades on its own — it tends to fade through small, safe, repeated exposure with someone who won't rush them. That's exactly what I build every class around, whatever age we're starting at.",
        ],
      },
    ],
    closing: [
      "If you're not sure where your child would fit, message me their age and a quick description of how they are around water. I'll tell you honestly where I think we should start — no pressure, just a straight answer.",
    ],
  },
  {
    slug: "its-never-too-late-adult-swimming-lessons-dubai",
    title: "It's Never Too Late to Learn: Adult Swimming Lessons in Dubai",
    description:
      "Coach Mary on teaching adults to swim in Dubai — why embarrassment is the biggest hurdle (not ability), what a ladies-only class looks like, and how progress really happens.",
    excerpt:
      "Most of my adult students tell me the same thing on day one: 'I should have done this years ago.' Here's why it's never too late.",
    category: "Adult Swimmers",
    tags: ["adult swimming lessons Dubai", "ladies-only swim classes Dubai", "learn to swim as an adult"],
    publishedAt: "2026-02-18",
    readingTime: "5 min read",
    coverGradient: "linear-gradient(160deg, #f69ca6 0%, #0672a6 55%, #003568 100%)",
    intro: [
      "A good number of my students aren't children at all — they're adults, often in their 30s, 40s, or well beyond, who never learned to swim and have spent years quietly avoiding pools, beaches, and boat trips because of it. If that's you, I want you to know something before you read another word: you are nowhere near as unusual as you think, and it is absolutely not too late.",
    ],
    sections: [
      {
        heading: "The real barrier usually isn't ability — it's embarrassment",
        paragraphs: [
          "In almost every first conversation with an adult beginner, the water itself isn't what worries them most. It's the idea of being watched, of feeling like the only adult in the pool who can't do something children can. I hear some version of \"I feel silly asking this\" constantly, and every time, I mean it when I say: you shouldn't.",
          "Swimming is a skill, not an instinct. Plenty of capable, confident adults simply never had the chance to learn as children — because of access, fear, or circumstance. There's nothing to be embarrassed about in fixing that now.",
        ],
      },
      {
        heading: "Why I run a ladies-only group",
        paragraphs: [
          "A lot of the adult women I teach have told me directly that a mixed class, or a class visible to strangers, would have kept them from ever starting. So I run a ladies-only adult group specifically for swimmers who want a more private, comfortable setting — no men, no children, just other women learning at the same starting point, with me.",
          "It's consistently one of the most rewarding groups I teach, because the atmosphere shifts almost immediately. Once the fear of being judged disappears, people relax into learning remarkably quickly.",
        ],
      },
      {
        heading: "What progress actually looks like as an adult learner",
        paragraphs: [
          "Adults tend to progress differently than children — often faster in some ways, because you can follow instructions and understand the mechanics of a stroke immediately, and slower in others, because unlearning years of tension in the water takes real patience. I build every adult lesson around comfort first: relaxing in the water, trusting that you'll float, before we ever discuss technique.",
          "Most of my adult students are doing unassisted laps within a few months. A few take longer, and that's completely fine — I've never once rushed an adult through a fear they weren't ready to move past.",
        ],
      },
      {
        heading: "Private, semi-private, or group — what fits you?",
        paragraphs: [
          "Some adults want the anonymity and lower cost of a group class. Others prefer private lessons, either because their schedule is unpredictable or because they'd rather build confidence one-on-one before joining a group. I'll talk this through honestly with you based on what you tell me about your comfort level — there's no single right answer.",
        ],
      },
    ],
    closing: [
      "If you've been putting this off, I'd genuinely love to be the person who finally gets you comfortable in the water. Message me on WhatsApp — you don't need to explain or justify why you never learned. Just tell me where you're starting from, and we'll go from there.",
    ],
  },
  {
    slug: "signs-ready-move-group-to-private-swim-lessons",
    title: "5 Signs It's Time to Move from Group to Private Swim Lessons",
    description:
      "Coach Mary breaks down the 5 signs that show a swimmer is ready to move from group classes into private or semi-private lessons for faster, more focused progress.",
    excerpt:
      "Group classes are wonderful for a lot of swimmers — but not forever, and not for everyone. Here's how I know when it's time to switch.",
    category: "Choosing a Class",
    tags: ["private swim lessons Dubai", "semi-private swim classes Dubai", "group vs private swimming lessons"],
    publishedAt: "2026-03-24",
    readingTime: "5 min read",
    coverGradient: "linear-gradient(160deg, #ffc600 0%, #ef3f6c 55%, #0a4a86 100%)",
    intro: [
      "Parents ask me this a lot: \"Should we switch from group lessons to private?\" There's no universal answer, but after 17 years of teaching both formats, I've noticed the same handful of signs show up again and again when a switch actually makes sense. Here are the five I look for.",
    ],
    sections: [
      {
        heading: "1. Progress has quietly plateaued",
        paragraphs: [
          "Every swimmer improves quickly at first, then naturally slows down — that's normal. But if your child has been stuck on the exact same skill for several weeks in a group class, it's often because the group's pace has moved past their specific sticking point, or the class simply can't dedicate the repeated, individual correction that one particular skill needs.",
        ],
      },
      {
        heading: "2. Your child is holding back to match the group",
        paragraphs: [
          "I've taught plenty of kids who are quietly ahead of their group — capable of more, but pacing themselves down to stay comfortable with friends or avoid standing out. That's not a bad thing socially, but it does mean their technical growth has essentially paused. Private or semi-private lessons let a swimmer like this actually push forward.",
        ],
      },
      {
        heading: "3. There's a specific fear or block a group class can't address",
        paragraphs: [
          "Group classes move at a shared pace. If your child has one particular block — putting their face fully underwater, jumping in unassisted, swimming without a wall in sight — that fear often needs concentrated, repeated attention that a group format, by its nature, can't always give in the moment. This is where I see private lessons make the fastest difference.",
        ],
      },
      {
        heading: "4. You have a real goal with a timeline",
        paragraphs: [
          "Whether it's a school swim test, a competitive squad tryout, or simply wanting your child water-safe before a trip, a fixed goal with a fixed date is one of the clearest signs that focused, one-on-one coaching will get you there faster than a general group curriculum.",
        ],
      },
      {
        heading: "5. Scheduling has become the real obstacle",
        paragraphs: [
          "Sometimes it's not about skill at all — it's that a group class's fixed weekly slot doesn't fit your family's life anymore. Private lessons, especially the ones I run at your own building's pool, solve this directly. If missed classes are piling up because of schedule conflicts, that alone is worth a conversation.",
        ],
      },
    ],
    closing: [
      "If one or two of these sound familiar, it doesn't necessarily mean group classes were the wrong choice — it just might mean it's time for the next step. Message me on WhatsApp and tell me a bit about where your swimmer is at. I'll give you my honest opinion on whether private, semi-private, or staying in group is the right call.",
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
