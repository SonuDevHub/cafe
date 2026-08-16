import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { HowItWorks } from "@/components/site/HowItWorks";
import { EditorialProductRow } from "@/components/site/EditorialProductRow";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { SplitFeature } from "@/components/site/SplitFeature";
import { PillarList } from "@/components/site/PillarList";
import { PullQuote } from "@/components/site/PullQuote";
import { CTABand } from "@/components/site/CTABand";

import food from "@/assets/food.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import interior from "@/assets/interior.jpg";
import roast from "@/assets/roast.jpg";
import terroir from "@/assets/terroir.jpg";
import realMomos from "@/assets/interior/19.jpg";
import realInterior from "@/assets/interior/3.jpg";
import realGuestsAtTable from "@/assets/interior/4.jpg";
import realLatteSmiley from "@/assets/interior/5.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";
import realLatteHeartBookshelf from "@/assets/interior/20.jpg";
import realCoffeeAndPastry from "@/assets/interior/32.jpg";

export const Route = createFileRoute("/food")({
  head: () => ({
    meta: [
      { title: "Food — Café Roastique" },
      { name: "description", content: "Thoughtfully crafted pairings designed to complement the coffee." },
      { property: "og:title", content: "Food — Café Roastique" },
      { property: "og:description", content: "Seasonal pastries and small plates built around the coffee menu." },
      { property: "og:url", content: "/food" },
      { property: "og:image", content: food },
    ],
    links: [{ rel: "canonical", href: "/food" }],
  }),
  component: Food,
});

function Food() {
  return (
    <>
      <PageHeader
        eyebrow="Food"
        title="Pairings for a Morning"
        subtitle="A short, seasonal menu built to complement, never compete with, the coffee."
        image={food}
        imageAlt="Overhead pastry and coffee"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>Every dish is designed to complement, never compete.</>}
        supporting={
          <>
            <p>Seasonal ingredients, local artisans, restraint on the plate. A menu of small pleasures kept in careful balance with the cup.</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground/80">
              <span>Seasonal Menu</span>
              <span aria-hidden>·</span>
              <span>Small-Batch Bakes</span>
              <span aria-hidden>·</span>
              <span>Local Producers</span>
            </div>
          </>
        }
      />

      <HowItWorks
        eyebrow="Pairing"
        title="A coffee-first approach"
        intro="At the counter, we start with the coffee — and let the food follow."
        steps={[
          { title: "Choose the coffee", description: "Select an origin, a roast, or the day's pour-over — the cup that will lead." },
          { title: "Explore pairings", description: "We suggest a pastry or plate that draws out the coffee's character." },
          { title: "Experience the harmony", description: "Small bites, calm rhythm, and a cup that finishes the sentence." },
          { title: "Ask the barista", description: "Not sure where to start? Tell us what you're drinking and we'll point you to the plate that fits." },
        ]}
      />

      <PillarList
        eyebrow="On the Counter"
        title="Three ways to eat slowly"
        intro="The menu is short on purpose — three simple categories, rotated with the season."
        pillars={[
          { label: "Pastries", title: "Laminated & baked fresh", description: "Croissants, morning buns, and slow-fermented doughs, baked through the day in small batches.", image: food },
          { label: "Small Plates", title: "Savoury, seasonal, simple", description: "Toasts, salads, and light plates built around whatever is good this week.", image: realMomos },
          { label: "Sweets", title: "A quiet finish", description: "Cookies, bars, and small desserts, restrained enough to let the coffee close the meal.", image: roast },
        ]}
      />

      <EditorialProductRow
        eyebrow="Seasonal Menu"
        title="A short list, kept in season."
        intro="A rotating selection. The items below are placeholders for the current menu; specifics change with the season."
        items={[
          { name: "Almond Ember", note: "Toasted almond, brown butter, a whisper of orange peel.", image: food, meta: "Pastry · Pairs with Espresso" },
          { name: "Cardamom Fold", note: "Laminated pastry, cardamom sugar, warm from the counter.", image: signatureDrink, meta: "Pastry · Pairs with Latte" },
          { name: "Sourdough Toast", note: "House sourdough, seasonal spread, olive oil, sea salt.", image: interior, meta: "Small Plate · Pairs with Pour-Over" },
          { name: "Cocoa Rye Cookie", note: "Dark cocoa, rye flour, a slow, quiet sweetness.", image: roast, meta: "Cookie · Pairs with Filter" },
        ]}
        columns={4}
      />

      <MasonryGallery
        eyebrow="Craft"
        title="A quiet look at the counter"
        images={[
          { src: realInterior, alt: "The café's seating area", span: "wide" },
          { src: realLatteSmiley, alt: "Latte art with a smiley face" },
          { src: realIcedCoffee, alt: "Iced coffee" },
          { src: realGuestsAtTable, alt: "Guests at a table", span: "wide" },
          { src: realLatteHeartBookshelf, alt: "Latte with heart art" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
        ]}
      />

      <SplitFeature
        eyebrow="Sourcing"
        title="Local & seasonal, on purpose"
        body={
          <>
            <p>
              Flour, dairy, and fruit come from a small circle of growers and
              bakers we return to season after season, rather than a rotating
              list of suppliers.
            </p>
            <p>
              If it isn't in season, it isn't on the counter — even if that
              means a shorter menu some weeks.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Seasonal produce landscape"
        reverse
      />

      <SplitFeature
        eyebrow="Behind the Menu"
        title="A kitchen built to listen"
        body={
          <>
            <p>
              Our kitchen works in short seasons and small batches, in
              conversation with the coffee bar. The head baker is introduced by
              role for now — a full profile will follow.
            </p>
            <p>
              What ships to the counter is what tasted right that morning.
              Nothing more, nothing less.
            </p>
          </>
        }
        image={interior}
        imageAlt="Warm café interior"
        tone="muted"
      />

      <PullQuote
        quote="The plate steps back. The cup steps forward. Every so often, they meet in the middle."
        attribution="Placeholder — editorial pull quote"
      />

      <CTABand
        eyebrow="Visit"
        title="Join us for a quiet morning ritual."
        image={interior}
        ctas={[
          { label: "Plan Your Visit", to: "/visit" },
          { label: "See the Coffee Menu", to: "/coffee" },
        ]}
      />
    </>
  );
}