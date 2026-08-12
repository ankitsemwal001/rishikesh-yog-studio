// ============================================================================
// BUSINESS CONTENT — all client-editable content lives here; the JSX reads
// from this file only.
//
// PLACEHOLDER CONTENT — confirm with the client before launch:
//   * SERVICES: names, tags and descriptions are a DRAFT. The client will
//     confirm the final class names and pricing (pricing is intentionally
//     not included anywhere yet — add a `price` field here when confirmed).
//   * All image URLs are royalty-free Unsplash placeholders. The client will
//     supply real photos of the studio, the teacher and classes in session —
//     just swap the `src` values below (drop-in replacement).
// ============================================================================

export const BUSINESS = {
  name: 'Rishikesh Yog Studio',
  address: '3rd Floor, Tiwari Complex, Tilak Road, Bankhandi, Palika Nagar, Rishikesh, Uttarakhand 249201, India',
  addressShort: '3rd Floor, Tiwari Complex, Tilak Road, Palika Nagar, Rishikesh, Uttarakhand 249201',
  phoneDisplay: '+91 90681 40605',
  phoneHref: 'tel:+919068140605',
  hours: 'Open daily (Monday–Sunday), 8:30 AM – 6:30 PM',
  hoursShort: '8:30 AM – 6:30 PM',
  days: 'Monday – Sunday',
  rating: 4.8,
  reviewCount: 33,
  ratingLabel: '4.8★ from 33 Google reviews',
};

export const NAV_LINKS = [
  { label: 'Teacher', href: '#teacher' },
  { label: 'Classes', href: '#classes' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export const TEACHER = {
  name: 'Acharya Sandeep ji',
  namePlain: 'Sandeep Chauhan',
  // Real studio photo supplied by the client (public/assets/teacher/4.jpg).
  photo: {
    src: '/assets/teacher/4.jpg',
    alt: 'Acharya Sandeep ji, lead teacher at Rishikesh Yog Studio',
  },
};

// DRAFT SERVICES — names, tags and descriptions pending client confirmation.
export const SERVICES = [
  {
    name: 'Hatha Yoga',
    tag: 'Daily · any level',
    description:
      'The daily foundational class — breath-led postures at a steady pace. The class anyone can join, first-timers welcome.',
  },
  {
    name: 'Body-Opening & Alignment',
    tag: 'Signature class',
    description:
      "The studio's signature class. Slow, precise mobility and posture correction — the class reviewers call some of the best in the city.",
  },
  {
    name: 'Meditation & Pranayama',
    tag: 'Breathwork · seated',
    description: 'Breathwork and seated practice, often paired with the morning asana class.',
  },
  {
    name: 'Personal / 1:1 Sessions',
    tag: 'Private',
    description:
      'Private instruction for injuries, tight schedules or specific goals — one-to-one attention, paced entirely to you.',
  },
  {
    name: "Beginner's Track",
    tag: 'Gentle onboarding',
    description:
      'Gentle onboarding for first-timers — and for travelers passing through Rishikesh who want a safe introduction.',
  },
  {
    name: 'Therapeutic & Flexibility',
    tag: 'Restorative',
    description: 'Restorative work for chronic stiffness and long-term flexibility.',
  },
];

// Paraphrased from Google reviews (copyright-safe) — use these lines exactly.
export const TESTIMONIALS = [
  {
    text: "He's genuinely professional in both yoga and meditation, and explains everything clearly.",
    attr: 'Google review',
  },
  {
    text: "The body-opening classes with Sandeep sir are some of the best I've taken in the city.",
    attr: 'Google review',
  },
  {
    text: "Cooperative, experienced, and easy to learn from — exactly what you'd want from a guru.",
    attr: 'Google review',
  },
];

// Client's real studio photos (public/assets/teacher/). Labels/alt text are
// generic pending client confirmation — the client should rename them to
// match what each photo actually shows.
export const GALLERY = [
  {
    src: '/assets/teacher/1.jpg',
    alt: 'Photograph of Rishikesh Yog Studio',
    label: 'At the studio',
  },
  {
    src: '/assets/teacher/2.jpg',
    alt: 'Photograph of Rishikesh Yog Studio',
    label: 'Inside the studio',
  },
  {
    src: '/assets/teacher/3.jpg',
    alt: 'Photograph of Rishikesh Yog Studio',
    label: 'Practice',
  },
  {
    src: '/assets/teacher/5.jpg',
    alt: 'Photograph of Rishikesh Yog Studio',
    label: 'Daily practice',
  },
  {
    src: '/assets/teacher/6.jpg',
    alt: 'Photograph of Rishikesh Yog Studio',
    label: 'At the studio',
  },
];
