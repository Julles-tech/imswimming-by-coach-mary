export type Testimonial = {
  name: string;
  relation: string;
  program: string;
  quote: string;
  rating: number;
};

// Placeholder testimonials written in the voice of Dubai parents/adult students.
// TODO: Replace with real client reviews (see CLAUDE.md placeholders list).
export const testimonials: Testimonial[] = [
  {
    name: "Fatima A.",
    relation: "Mother of a 2-year-old",
    program: "Baby & Me",
    quote:
      "My daughter used to cry the second her feet touched water. Three sessions into Baby & Me and she's giggling through face splashes. Coach Mary is unbelievably patient.",
    rating: 5,
  },
  {
    name: "James R.",
    relation: "Father of two",
    program: "Semi-Private Classes",
    quote:
      "We book semi-private so our boys learn together, and honestly the personal attention is better than any group class we've tried in Dubai. Both are swimming independently now.",
    rating: 5,
  },
  {
    name: "Sara K.",
    relation: "Adult student",
    program: "Group Classes — Ladies Only",
    quote:
      "I'm 34 and never learned to swim. The ladies-only group meant I could actually ask 'basic' questions without feeling embarrassed. I'm doing full laps now.",
    rating: 5,
  },
  {
    name: "Devika M.",
    relation: "Mother of a 7-year-old",
    program: "Private Classes",
    quote:
      "Coach Mary comes to our building pool, which changed everything for our schedule. My son went from afraid of the deep end to swimming 25 meters in under two months.",
    rating: 5,
  },
  {
    name: "Omar H.",
    relation: "Father of a 10-year-old",
    program: "Group Classes",
    quote:
      "What stood out was how safety-first every single session is. Nothing is rushed, everything is explained, and my daughter actually looks forward to class day.",
    rating: 5,
  },
];
