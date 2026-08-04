import journalHero from "@/assets/journal.jpg";
import terroir from "@/assets/terroir.jpg";
import pourOver from "@/assets/pour-over.jpg";
import community from "@/assets/community.jpg";
import projectNe from "@/assets/project-ne.jpg";

export type JournalCategory = "Origins" | "Brew Guides" | "Community" | "Journeys";

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  publishedAt: string;
  readMinutes: number;
  heroImage: string;
  author: string;
  body: string[];
};

// PLACEHOLDER posts — content to be replaced by verified editorial copy.
export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "letters-from-the-highlands",
    title: "Letters from the Highlands",
    excerpt: "A slow walk through the terraces of Northeast India, where mist and altitude quietly shape a coffee's character.",
    category: "Origins",
    publishedAt: "2025-11-04",
    readMinutes: 7,
    heroImage: terroir,
    author: "Editorial",
    body: [
      "The road climbs before the light does. Somewhere past the second bend, the valley disappears into cloud, and the only sound left is the small hush of leaves against the window.",
      "This is where the coffee begins — not in a bag, not on a shelf, but in a soil that remembers monsoons and a shade that has never quite been named.",
      "We keep coming back for the same reason: to listen. To the growers, to the water, to the way a single cherry, held between two fingers, sounds different at different altitudes.",
    ],
  },
  {
    slug: "a-quiet-guide-to-the-v60",
    title: "A Quiet Guide to the V60",
    excerpt: "Notes on ratio, temperature, and patience — a brew ritual designed to be lived, not performed.",
    category: "Brew Guides",
    publishedAt: "2025-10-18",
    readMinutes: 5,
    heroImage: pourOver,
    author: "Brew Bar",
    body: [
      "The V60 rewards attention more than it rewards technique.",
      "Start with fresh coffee and clean water. Warm the vessel. Bloom for thirty seconds. From there, everything is a conversation.",
      "There is no single correct pour. There is only the pour you learn to make in your own kitchen, at your own pace, on your own morning.",
    ],
  },
  {
    slug: "the-room-that-listens-back",
    title: "The Room That Listens Back",
    excerpt: "On what happens when a café stops being a café and becomes a living room for a small city.",
    category: "Community",
    publishedAt: "2025-09-30",
    readMinutes: 6,
    heroImage: community,
    author: "Community",
    body: [
      "There is a particular quiet that arrives in a room after a good conversation. It is the sound of people staying.",
      "Our Wednesday cuppings began as an experiment. They have become, almost accidentally, the calmest hour of our week.",
      "We built a brew bar. What we ended up with is a room that listens back.",
    ],
  },
  {
    slug: "notes-on-project-ne",
    title: "Notes on Project NE",
    excerpt: "Why we source close to home, and what it takes to build a relationship rather than a supply chain.",
    category: "Journeys",
    publishedAt: "2025-09-12",
    readMinutes: 8,
    heroImage: projectNe,
    author: "Editorial",
    body: [
      "Project NE is not a marketing line. It is a working practice, and it is still, in many ways, a question.",
      "How do you honour a place without romanticising it? How do you translate a growing season into a cup without losing what made the season?",
      "The answer we keep returning to is the least glamorous one: show up. Ask. Listen. Come back.",
    ],
  },
  {
    slug: "on-water-and-patience",
    title: "On Water and Patience",
    excerpt: "A short essay on the ingredient we think about the most, and the discipline it asks of us.",
    category: "Brew Guides",
    publishedAt: "2025-08-22",
    readMinutes: 4,
    heroImage: journalHero,
    author: "Brew Bar",
    body: [
      "Ninety-eight percent of a cup of coffee is water. And yet water is the ingredient we most often forget to taste.",
      "The right water does not shout. It steps back. It lets the coffee finish its own sentence.",
      "We filter, we mineralise, we test — and then we get out of the way.",
    ],
  },
  {
    slug: "seasons-at-the-counter",
    title: "Seasons at the Counter",
    excerpt: "How the menu breathes with the year — and why some coffees only live for a few weeks at a time.",
    category: "Origins",
    publishedAt: "2025-08-04",
    readMinutes: 5,
    heroImage: terroir,
    author: "Editorial",
    body: [
      "A microlot is a small, honest thing. It arrives, it is served, and then it is gone.",
      "We keep a chalkboard for these. It is one of the few places where our menu admits, plainly, that it is impermanent.",
      "The chalk is on purpose.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}