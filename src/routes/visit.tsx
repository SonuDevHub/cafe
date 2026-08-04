import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { LocationBlock } from "@/components/site/LocationBlock";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { SplitFeature } from "@/components/site/SplitFeature";
import { CTABand } from "@/components/site/CTABand";

import interior from "@/assets/interior.jpg";
import pourOver from "@/assets/pour-over.jpg";
import food from "@/assets/food.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import roast from "@/assets/roast.jpg";
import community from "@/assets/community.jpg";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit — Café Roastique" },
      { name: "description", content: "Find your moment of quiet at Café Roastique in Noida — hours, directions, and what to expect." },
      { property: "og:title", content: "Visit — Café Roastique" },
      { property: "og:description", content: "Address, hours, directions, and a guide to your first visit." },
      { property: "og:url", content: "/visit" },
      { property: "og:image", content: interior },
    ],
    links: [{ rel: "canonical", href: "/visit" }],
  }),
  component: Visit,
});

function Visit() {
  return (
    <>
      <PageHeader
        eyebrow="Visit"
        title="A Moment of Quiet"
        subtitle="A short guide to your first visit — the room, hours, and directions."
        image={interior}
        imageAlt="Warm interior of Café Roastique"
      />

      <LocationBlock title="The Café" eyebrow="Primary Location" />

      <MasonryGallery
        eyebrow="The Space"
        title="A quiet, unhurried room."
        images={[
          { src: interior, alt: "Interior", span: "wide" },
          { src: pourOver, alt: "Pour-over" },
          { src: signatureDrink, alt: "Latte" },
          { src: food, alt: "Pastry and coffee", span: "wide" },
          { src: roast, alt: "Roasted beans" },
          { src: community, alt: "Community" },
        ]}
      />

      <SplitFeature
        eyebrow="What to Expect"
        title="A slow greeting and a warm room"
        body={
          <>
            <p>
              A quiet counter. The smell of coffee ground to order. A pour that
              begins before you finish ordering it.
            </p>
            <p>
              Sit anywhere. Stay as long as you like.
            </p>
          </>
        }
        image={signatureDrink}
        imageAlt="Overhead latte with rosetta"
        reverse
        tone="muted"
      />

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <div className="eyebrow mb-3">Plan Your Visit</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">A few small things.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Parking & Arrival", "Street parking around the block; the entrance is on the side. Metro and cycle-friendly."],
              ["House Guidelines", "Laptops welcome in the morning; the afternoon room is kept for conversation and calls are taken outside."],
              ["Best Time to Visit", "The golden hour after opening, and the quiet stretch after 15:00. Weekends fill quickly."],
            ].map(([label, text]) => (
              <article key={label} className="border border-border p-8">
                <div className="eyebrow mb-3">{label}</div>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Private Events"
        title="A room, quietly reserved."
        image={interior}
        tone="ink"
        ctas={[{ label: "Enquire About Private Bookings", to: "/contact" }]}
      />
    </>
  );
}