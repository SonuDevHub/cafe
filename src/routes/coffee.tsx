import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SplitFeature } from "@/components/site/SplitFeature";
import { EditorialProductRow } from "@/components/site/EditorialProductRow";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { PullQuote } from "@/components/site/PullQuote";
import { CTABand } from "@/components/site/CTABand";

import terroir from "@/assets/terroir.jpg";
import projectNe from "@/assets/project-ne.jpg";
import roast from "@/assets/roast.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import pourOver from "@/assets/pour-over.jpg";
import heroMountains from "@/assets/hero-mountains.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import interior from "@/assets/interior.jpg";

export const Route = createFileRoute("/coffee")({
  head: () => ({
    meta: [
      { title: "Our Coffee — Café Roastique" },
      { name: "description", content: "Single-origin coffees and signature blends from Northeast India and beyond, presented as editorial features." },
      { property: "og:title", content: "Our Coffee — Café Roastique" },
      { property: "og:description", content: "Single origins, seasonal microlots, and the terroir behind them." },
      { property: "og:url", content: "/coffee" },
      { property: "og:image", content: terroir },
    ],
    links: [{ rel: "canonical", href: "/coffee" }],
  }),
  component: Coffee,
});

function Coffee() {
  return (
    <>
      <PageHeader
        eyebrow="Our Coffee"
        title="From Mountain to Cup"
        subtitle="A short, considered list of signature drinks, espresso, and seasonal Northeast microlots."
        image={terroir}
        imageAlt="Highland coffee terroir emerging from mist"
      />

      <EditorialStatement
        eyebrow="An honest list"
        statement={<>Fewer coffees, chosen carefully, and served the way they were grown.</>}
        supporting={
          <p>
            Every coffee on this page is a placeholder for the current lot. Real
            bean names, elevations, and processing details will replace this
            copy as each harvest arrives at the counter.
          </p>
        }
      />

      {/* SIGNATURE BEVERAGES */}
      <EditorialProductRow
        eyebrow="Signature Beverages"
        title="Drinks that only exist here."
        intro="A small set of house drinks built around origin flavour — never syrups pretending to be flavour."
        items={[
          { name: "The Mountain Cortado", note: "A short milk drink built on our House Blend — cocoa, hazelnut, orange peel.", image: signatureDrink, meta: "Signature · 90 ml", linkTo: "/brew-bar", linkLabel: "See at the Brew Bar" },
          { name: "Highland Cold Extract", note: "Slow-drawn cold coffee, unsweetened — dark chocolate, dried fig, quiet finish.", image: pourOver, meta: "Signature · Cold", linkTo: "/brew-bar", linkLabel: "See at the Brew Bar" },
          { name: "Monsoon Iced Filter", note: "Manual brew, poured over ice — cherry, cocoa, molasses.", image: coffeeBag, meta: "Signature · Seasonal", linkTo: "/brew-bar", linkLabel: "See at the Brew Bar" },
        ]}
      />

      {/* ESPRESSO */}
      <SplitFeature
        eyebrow="Espresso"
        title="A quiet, honest espresso."
        body={
          <>
            <p>
              We pull on a single blend, dialled daily for balance rather than
              intensity — a shot that reads as milk chocolate, hazelnut, and a
              hint of orange peel.
            </p>
            <p>
              Milk drinks are built on the same shot, without added sugar in
              the recipe. The bar list is intentionally short.
            </p>
          </>
        }
        image={roast}
        imageAlt="An espresso pulled at the bar"
      />

      <EditorialProductRow
        eyebrow="Espresso Bar"
        title="A short bar list."
        items={[
          { name: "Espresso", note: "A double shot of the House Blend, served short.", image: roast, meta: "Espresso · 30 ml" },
          { name: "Cortado", note: "Espresso, cut with a little steamed milk.", image: signatureDrink, meta: "Milk · 90 ml" },
          { name: "Flat White", note: "Espresso with a thin, silken layer of milk.", image: interior, meta: "Milk · 150 ml" },
          { name: "Long Black", note: "A double espresso poured over hot water.", image: coffeeBag, meta: "Black · 180 ml" },
        ]}
        columns={4}
      />

      {/* MANUAL BREWS */}
      <SplitFeature
        eyebrow="Manual Brews"
        title="A room for the pour-over."
        body={
          <>
            <p>
              At the Brew Bar, we serve manual brews as their own small
              discipline — one coffee, one method, one careful pour, brewed in
              front of you.
            </p>
            <p>
              V60, Chemex, AeroPress, and syphon are all on the counter. The
              method is chosen for the coffee, not the other way around.
            </p>
          </>
        }
        image={pourOver}
        imageAlt="Water poured slowly through a paper filter"
        reverse
        tone="muted"
        ctaLabel="Visit the Brew Bar"
        ctaTo="/brew-bar"
      />

      <EditorialProductRow
        eyebrow="On the Brew Bar"
        title="Methods, served single-cup."
        items={[
          { name: "V60", note: "Clean, articulated, and bright — best for washed lots.", image: pourOver, meta: "Filter · 250 ml" },
          { name: "Chemex", note: "Long, unhurried body — glass, thick paper, a quiet pour.", image: interior, meta: "Filter · 400 ml" },
          { name: "AeroPress", note: "Concentrated, chocolate-forward, and warm.", image: roast, meta: "Immersion · 200 ml" },
          { name: "Syphon", note: "A theatrical extraction — tea-like, aromatic, precise.", image: signatureDrink, meta: "Vacuum · 300 ml" },
        ]}
        columns={4}
      />

      <PullQuote
        quote="Brew for the coffee in front of you — not the coffee you wish it was."
        attribution="Placeholder — Brew Bar notes"
        tone="muted"
      />

      {/* NORTHEAST INDIAN ORIGINS */}
      <SplitFeature
        eyebrow="Northeast Indian Origins"
        title="The mineral character of a region."
        body={
          <>
            <p>
              Steep elevations, monsoon mist, and native shade give the coffees
              of Northeast India a quiet, unforced complexity — notes of dark
              chocolate, spice, and stone fruit that arrive without insistence.
            </p>
            <p>
              We source almost entirely from this region, through Project NE —
              a long-form commitment to a small number of producers.
            </p>
          </>
        }
        image={heroMountains}
        imageAlt="Misty highlands emerging from fog"
        ctaLabel="Read Project NE"
        ctaTo="/project-ne"
      />

      <EditorialProductRow
        eyebrow="Single Origins"
        title="From Northeast India, this season."
        intro="Placeholders for the current single-origin lots on the shelf. Real names, farms and elevations replace this copy as each harvest arrives."
        items={[
          { name: "Nagaland Highland — Washed", note: "Dark chocolate, cardamom, dried fig — long, quiet finish.", image: coffeeBag, meta: "Nagaland · 1,400 m · Washed", linkTo: "/project-ne", linkLabel: "Read the Origin Story" },
          { name: "Nagaland Highland — Natural", note: "Black cherry, cocoa, molasses — round, fruit-forward body.", image: projectNe, meta: "Nagaland · 1,450 m · Natural", linkTo: "/project-ne", linkLabel: "Read the Origin Story" },
          { name: "Highland Honey Microlot", note: "Wild honey, stone fruit, spice — a limited seasonal lot.", image: pourOver, meta: "Northeast India · 1,550 m · Honey", linkTo: "/project-ne", linkLabel: "Read the Origin Story" },
        ]}
      />

      {/* SEASONAL */}
      <SplitFeature
        eyebrow="Roasting"
        title="Small batches. Honest to origin."
        body={
          <>
            <p>
              We roast in small batches, on a profile built for the character of
              each lot — never a single fixed curve, and never a dark roast
              used to hide a coffee's own voice.
            </p>
            <p>
              A roaster's job, we think, is to get out of the way.
            </p>
          </>
        }
        image={roast}
        imageAlt="Roasted beans in a cooling tray"
        reverse
        tone="muted"
      />

      <EditorialProductRow
        eyebrow="Seasonal Selections"
        title="Here for a few weeks, then gone."
        intro="Limited-release microlots — experimental processing, unusual varietals, or lots too small to keep on the shelf year-round."
        items={[
          { name: "Anaerobic Honey — Winter Release", note: "Tropical fruit, ripe pear, a long syrupy finish.", image: projectNe, meta: "Microlot · Anaerobic Honey" },
          { name: "Extended Fermentation", note: "Berry compote, cocoa nib, wine-like acidity.", image: coffeeBag, meta: "Microlot · Extended Fermentation" },
          { name: "Peaberry Selection", note: "Concentrated sweetness, citrus zest, clean finish.", image: pourOver, meta: "Microlot · Peaberry" },
        ]}
      />

      {/* FUTURE PACKAGED */}
      <SplitFeature
        eyebrow="Coming Soon"
        title="Packaged coffee, for a room somewhere else."
        body={
          <>
            <p>
              We are preparing a small range of packaged coffees for home —
              whole bean, honestly labelled, with the producer, altitude, and
              processing on the bag rather than in a paragraph elsewhere.
            </p>
            <p>
              A subscription and a mail-order shelf will follow. Both will
              launch quietly, once we can promise the coffee inside the bag.
            </p>
          </>
        }
        image={coffeeBag}
        imageAlt="A kraft-paper coffee bag on a stone counter"
        reverse
        ctaLabel="Be notified"
        ctaTo="/contact"
      />

      <CTABand
        eyebrow="Continue"
        title="Experience these origins, brewed with intention."
        image={interior}
        ctas={[
          { label: "Visit the Brew Bar", to: "/brew-bar" },
          { label: "Read Project NE", to: "/project-ne" },
        ]}
      />
    </>
  );
}