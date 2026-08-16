import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { PillarList } from "@/components/site/PillarList";
import { HowItWorks } from "@/components/site/HowItWorks";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { PullQuote } from "@/components/site/PullQuote";
import { CTABand } from "@/components/site/CTABand";

import community from "@/assets/community.jpg";
import interior from "@/assets/interior.jpg";
import projectNe from "@/assets/project-ne.jpg";

import realDiwali from "@/assets/interior/2.jpg";
import realBikerMeetup from "@/assets/interior/10.jpg";
import realGameNight from "@/assets/interior/16.jpg";
import realHalloweenPizza from "@/assets/interior/7.jpg";
import realWinterGuest from "@/assets/interior/28.jpg";
import realPhotoCorner from "@/assets/interior/30.jpg";
import realHalloweenCrowd from "@/assets/interior/9.jpg";
import realTeamMeeting from "@/assets/interior/15.jpg";

type Category = "All" | "Tasting" | "Brewing" | "Origin" | "Open Mic" | "Seasonal";

const PROGRAMS: { title: string; description: string; when: string; duration?: string; category: Exclude<Category, "All"> }[] = [
  { title: "Introduction to Cupping", description: "A gentle first cupping — how to taste, and what to listen for.", duration: "90 min", when: "Alternate Saturdays · 10:00", category: "Tasting" },
  { title: "Brewing Masterclass: V60 & Phin", description: "Ratios, water, and a slow morning at the counter.", duration: "2 hrs", when: "Monthly · Sundays", category: "Brewing" },
  { title: "The Story of Northeast Indian Coffee", description: "An origin session on the region we work with most closely.", duration: "2 hrs", when: "Seasonal", category: "Origin" },
  { title: "Latte Art Fundamentals", description: "The pour, the pause, the small shapes in the cup.", duration: "90 min", when: "Alternate Fridays · 17:00", category: "Brewing" },
  { title: "Home Barista Essentials", description: "Grind, dose, extract — a practical hour for the kitchen counter.", duration: "60 min", when: "Weekly · Wednesdays", category: "Brewing" },
  { title: "Acoustic Fridays", description: "Quiet sets, warm light, an unhurried Friday evening.", when: "Every Friday · 19:00", category: "Open Mic" },
  { title: "Poetry & Pour-Overs", description: "Poems read slowly, coffees poured slower.", when: "Monthly · Thursdays", category: "Open Mic" },
  { title: "Producer Story Evenings", description: "A visiting grower, a small tasting, a long conversation.", when: "Seasonal", category: "Seasonal" },
  { title: "Harvest Supper", description: "A long-table meal built around a single harvest.", when: "Autumn · Once yearly", category: "Seasonal" },
];

const CATEGORIES: Category[] = ["All", "Tasting", "Brewing", "Origin", "Open Mic", "Seasonal"];

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community & Workshops — Café Roastique" },
      { name: "description", content: "Workshops, open mics, and seasonal events at Café Roastique — a living room for the curious." },
      { property: "og:title", content: "Community & Workshops — Café Roastique" },
      { property: "og:description", content: "Workshops, open mics, and seasonal gatherings." },
      { property: "og:url", content: "/community" },
      { property: "og:image", content: community },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
  component: Community,
});

function Community() {
  const [filter, setFilter] = useState<Category>("All");
  const filtered = filter === "All" ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);
  return (
    <>
      <PageHeader
        eyebrow="Community & Workshops"
        title="Coffee Brings People Together"
        subtitle="A living room for the curious, the creative, and the mindful alike."
        image={community}
        imageAlt="Hands cupping a ceramic mug in a warm circle"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>A café is a room. A community is what happens when it stays open.</>}
        supporting={<p>We built Café Roastique to be a place people stay in. Cuppings that turn into conversations. Open mics that turn into friendships. A calendar kept slow on purpose.</p>}
      />

      <PillarList
        eyebrow="Three Pillars"
        title="Workshops. Open Mic. Events."
        pillars={[
          { label: "Workshops", title: "Learning at the counter", description: "Hands-on classes for tasting, brewing, and understanding origin.", image: realHalloweenCrowd },
          { label: "Open Mic", title: "A stage for the quiet ones", description: "Poetry, acoustic sets, and warm rooms for small audiences.", image: realTeamMeeting },
          { label: "Events", title: "Seasonal gatherings", description: "Harvest suppers, producer meet-and-greets, cultural evenings.", image: projectNe },
        ]}
      />

      <section className="py-14 md:py-20 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <div className="eyebrow mb-4">Benefits</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">Why show up</h2>
          </div>
          <ul className="grid items-start gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Deepen Your Palate", "Cuppings and comparisons that train the tongue."],
              ["Find Your Creative Voice", "A small room to read, play, or listen in."],
              ["Connect with Growers", "Direct conversations with the people at origin."],
              ["Build Meaningful Rituals", "Small habits that add up to a slower life."],
            ].map(([label, text]) => (
              <li key={label} className="border-t border-border pt-5">
                <div className="eyebrow mb-2">{label}</div>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks
        eyebrow="How it works"
        title="From calendar to cup"
        steps={[
          { title: "Browse the Calendar", description: "A short list of upcoming workshops, open mics, and events." },
          { title: "Reserve Your Seat", description: "A quiet confirmation, a small deposit, a note in your inbox." },
          { title: "Arrive & Settle In", description: "Warm greeting at the counter, a drink to begin, a slow start." },
          { title: "Learn, Taste, Share", description: "The room does its work. You leave with something to think about." },
        ]}
      />

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow mb-3">The Calendar</div>
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">A short, seasonal calendar.</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`ease-editorial rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    filter === c
                      ? "border-foreground bg-foreground text-background shadow-soft"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">
              Nothing on the calendar in this category just yet. Check back soon.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((w) => (
                <li key={w.title} className="grid gap-4 py-8 md:grid-cols-[1fr_auto_auto_auto] md:items-baseline md:gap-10">
                  <div>
                    <div className="eyebrow mb-2 text-primary">{w.category}</div>
                    <h3 className="font-serif text-2xl leading-tight">{w.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{w.description}</p>
                  </div>
                  <div className="text-sm text-muted-foreground">{w.duration ?? "—"}</div>
                  <div className="text-sm text-muted-foreground">{w.when}</div>
                  <a href="/contact" className="text-sm tracking-wide text-foreground transition-opacity hover:opacity-70">
                    Reserve →
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <PullQuote
        quote="I came in for a coffee. I left with a Wednesday habit."
        attribution="Placeholder — community member"
      />

      <MasonryGallery
        eyebrow="Real Moments"
        title="Diwali. Halloween. A hundred small Fridays."
        images={[
          { src: realDiwali, alt: "The team celebrating Diwali at the counter", span: "wide" },
          { src: realBikerMeetup, alt: "A biker community meetup outside the café" },
          { src: realGameNight, alt: "Guests deep in a board game night" },
          { src: realHalloweenPizza, alt: "A Halloween-themed pizza night", span: "wide" },
          { src: realWinterGuest, alt: "A guest settling in during the winter season" },
          { src: realPhotoCorner, alt: "A seasonal photo corner at the café" },
        ]}
      />

      <CTABand
        title="There is a seat waiting for you."
        image={interior}
        ctas={[
          { label: "See the Calendar", to: "/contact" },
          { label: "Visit the Café", to: "/visit" },
        ]}
      />
    </>
  );
}