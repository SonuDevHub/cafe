import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SplitFeature } from "@/components/site/SplitFeature";
import { EditorialProductRow } from "@/components/site/EditorialProductRow";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { PullQuote } from "@/components/site/PullQuote";
import { PillarList } from "@/components/site/PillarList";
import { CTABand } from "@/components/site/CTABand";

import terroir from "@/assets/terroir.jpg";
import projectNe from "@/assets/project-ne.jpg";
import roast from "@/assets/roast.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import pourOver from "@/assets/pour-over.jpg";
import heroMountains from "@/assets/hero-mountains.jpg";
import realLatteHeart from "@/assets/interior/18.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import interior from "@/assets/interior.jpg";

export const Route = createFileRoute("/coffee")({
  head: () => ({
    meta: [
      { title: "Our Coffee — Café Roastique" },
      { name: "description", content: "Coffee recipes inspired by different parts of the world and carefully selected beans from Northeast India." },
      { property: "og:title", content: "Our Coffee — Café Roastique" },
      { property: "og:description", content: "Signature drinks, espresso, manual brews and Northeast Indian origins at Café Roastique." },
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
        subtitle="Coffee travels through places, cultures and traditions before it reaches a cup. At Café Roastique, we bring together coffee recipes inspired by different parts of the world and carefully selected beans from Northeast India."
        image={terroir}
        imageAlt="Highland coffee terroir emerging from mist"
      />

      <EditorialStatement
        eyebrow="An honest list"
        statement={<>A coffee menu should invite discovery without making the coffee complicated.</>}
        supporting={
          <p>
            From familiar espresso drinks to recipes with a story behind them,
            every cup has a reason to be here.
          </p>
        }
      />

      {/* SIGNATURE BEVERAGES */}
      <EditorialProductRow
        eyebrow="Signature Beverages"
        title="Drinks that only exist here."
        items={[
          { name: "Vietnamese Egg Latte", note: "A distinctive coffee inspired by the Vietnamese tradition of pairing coffee with a rich, creamy egg preparation.", image: signatureDrink, meta: "Signature · Vietnam-inspired", linkTo: "/brew-bar", linkLabel: "See at the Brew Bar" },
          { name: "Meghalaya in a Cup", note: "A signature creation inspired by the character and spirit of Northeast India.", image: realLatteHeart, meta: "Signature · Northeast India", linkTo: "/project-ne", linkLabel: "Read the Origin Story" },
          { name: "Spanish Bombón", note: "A rich meeting of espresso and condensed milk, balancing coffee intensity with sweetness.", image: roast, meta: "Signature · Spain-inspired", linkTo: "/brew-bar", linkLabel: "See at the Brew Bar" },
        ]}
      />

      {/* ESPRESSO */}
      <SplitFeature
        eyebrow="Espresso"
        title="A quiet, honest espresso."
        body={
          <p>
            Espresso is the foundation of many coffee traditions. We keep it
            simple and let the character of the coffee speak.
          </p>
        }
        image={roast}
        imageAlt="Coffee beans at the espresso bar"
      />

      <PillarList
        eyebrow="Espresso Bar"
        title="A short bar list."
        columns={5}
        pillars={[
          { label: "01", title: "Espresso", description: "A concentrated expression of coffee." },
          { label: "02", title: "Kahwa Coffee", description: "Our coffee interpretation inspired by the warmth and spice of Kashmiri Kahwa." },
          { label: "03", title: "Café Touba", description: "A coffee interpretation inspired by Senegalese spiced coffee." },
          { label: "04", title: "Flat White", description: "Espresso balanced with smooth steamed milk." },
          { label: "05", title: "Cortado", description: "Espresso softened with a measured amount of milk." },
        ]}
      />

      {/* MANUAL BREWS */}
      <SplitFeature
        eyebrow="Manual Brews"
        title="A room for the pour-over."
        body={
          <p>
            Manual brewing gives each coffee room to express itself. It invites
            attention to grind, water, ratio and time.
          </p>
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
          { name: "Pour Over", note: "Prepared using the V60 and Northeast Indian coffee.", image: pourOver, meta: "V60 · Nagaland" },
          { name: "French Press", note: "A fuller and more textured cup.", image: interior, meta: "Immersion" },
          { name: "AeroPress", note: "Adaptable brewing with a clean, expressive result.", image: signatureDrink, meta: "Pressure" },
          { name: "Cold Brew", note: "Slowly steeped for 36 hours.", image: realIcedCoffee, meta: "36-Hour Steep" },
        ]}
        columns={4}
      />

      <PullQuote
        quote="A slower brew gives you time to notice what is already there."
        context="Brew Bar"
        tone="muted"
      />

      {/* NORTHEAST INDIAN ORIGINS */}
      <SplitFeature
        eyebrow="Northeast Indian Origins"
        title="The mineral character of a region."
        body={
          <p>
            Our current sourcing includes coffee from Nagaland, Northeast India.
            Its growing environment and lot characteristics contribute to a
            distinctive cup.
          </p>
        }
        image={heroMountains}
        imageAlt="Misty highlands emerging from fog"
        ctaLabel="Read Project NE"
        ctaTo="/project-ne"
      />

      <SplitFeature
        eyebrow="Single Origin"
        title="From Northeast India, this season."
        body={
          <>
            <h3 className="font-serif text-2xl leading-tight">Nagaland — 100% Arabica</h3>
            <dl className="grid gap-x-8 gap-y-5 border-t border-border pt-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow mb-1">Elevation</dt>
                <dd>Approximately 1,400 metres above sea level</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1">Varietals</dt>
                <dd>SL 9 and SL 15</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="eyebrow mb-1">In the cup</dt>
                <dd>
                  Juicy, floral qualities, tanginess reminiscent of tamarind and
                  sweetness reminiscent of plum.
                </dd>
              </div>
            </dl>
            <p className="text-sm opacity-75">Specifications apply to the relevant lot.</p>
          </>
        }
        image={projectNe}
        imageAlt="Ripe coffee cherries held in a grower's hands"
        reverse
        tone="muted"
        ctaLabel="Read the Origin Story"
        ctaTo="/project-ne"
      />

      {/* SOURCING */}
      <SplitFeature
        eyebrow="Sourcing"
        title="Small batches. Honest to origin."
        body={
          <>
            <p>
              We focus on carefully selecting and sourcing coffee, paying
              attention to origin, lot information and cup character.
            </p>
            <p>Café Roastique does not operate its own roastery.</p>
          </>
        }
        image={roast}
        imageAlt="Carefully selected coffee beans"
      />

      {/* SEASONAL */}
      <EditorialStatement
        eyebrow="Seasonal Selections"
        statement={<>Here for a few weeks, then gone.</>}
        supporting={
          <p>
            Coffee availability can change with harvests and lots. Seasonal
            selections give us the opportunity to introduce different
            expressions of Northeast Indian coffee as they become available.
          </p>
        }
        tone="muted"
      />

      {/* FUTURE PACKAGED */}
      <SplitFeature
        eyebrow="Coming Soon"
        title="Packaged coffee, for a room somewhere else."
        body={
          <p>
            We are working towards bringing selected coffees to you in packaged
            form. More details will follow as the offering takes shape.
          </p>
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
        body={
          <p>
            Visit Café Roastique to explore our coffee menu and discover
            Northeast Indian origins at the counter.
          </p>
        }
        image={interior}
        ctas={[
          { label: "Plan Your Visit", to: "/visit" },
          { label: "Visit the Brew Bar", to: "/brew-bar" },
        ]}
      />
    </>
  );
}
