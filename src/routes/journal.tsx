import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { JournalCard } from "@/components/site/JournalCard";
import { JOURNAL_POSTS, type JournalCategory } from "@/content/journal";
import journalHero from "@/assets/journal.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Café Roastique" },
      { name: "description", content: "Stories from the mountains, the cup, and the journey in between." },
      { property: "og:title", content: "Journal — Café Roastique" },
      { property: "og:description", content: "Essays and notes on coffee, origin, and the slow ritual of the counter." },
      { property: "og:url", content: "/journal" },
      { property: "og:image", content: journalHero },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: Journal,
});

function Journal() {
  const [filter, setFilter] = useState<"All" | JournalCategory>("All");
  const CATEGORIES: ("All" | JournalCategory)[] = ["All", "Origins", "Brew Guides", "Community", "Journeys"];
  const visible = filter === "All" ? JOURNAL_POSTS : JOURNAL_POSTS.filter((p) => p.category === filter);
  const [featured, ...rest] = visible;
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Stories from the Mountains"
        subtitle="Essays and notes on coffee, origin, and the slow ritual we keep."
        image={journalHero}
        imageAlt="Winding mountain road at dawn"
      />

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-wrap gap-2">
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
          {visible.length === 0 ? (
            <p className="py-24 text-center text-sm text-muted-foreground">No stories in this category yet.</p>
          ) : (
            <>
              <div className="mb-12 grid items-start gap-10 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <JournalCard post={featured} size="lg" />
                </div>
                <div className="lg:col-span-2 space-y-10">
                  {rest.slice(0, 2).map((p) => (
                    <JournalCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>
              {rest.length > 2 && (
                <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
                  {rest.slice(2).map((p) => (
                    <JournalCard key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </>
          )}
          <div className="mt-12 text-center">
            <button className="link-underline text-sm tracking-wide text-muted-foreground">
              Load More Stories →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}