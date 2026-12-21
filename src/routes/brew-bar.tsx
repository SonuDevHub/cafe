import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { SplitFeature } from "@/components/site/SplitFeature";
import { PullQuote } from "@/components/site/PullQuote";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { CTABand } from "@/components/site/CTABand";

import pourOver from "@/assets/pour-over.jpg";
import roast from "@/assets/roast.jpg";
import interior from "@/assets/interior.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import heroMountains from "@/assets/hero-mountains.jpg";

import realLatteHeartBookshelf from "@/assets/interior/20.jpg";
import realLatteSmiley from "@/assets/interior/5.jpg";
import realCoffeeAndPastry from "@/assets/interior/32.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";

// Brew Bar methods. Copy from the consolidated website copy (Dec 2026).
// V60 is brewed with Nagaland coffee only; every cold brew variation follows
// the same 36-hour steep.
const METHODS = [
  {
    name: "V60 Pour Over",
    short: "V60",
    intro: "A careful, controlled pour that highlights the clarity and character of the coffee. Our V60 uses Nagaland coffee.",
    mood: "Clarity, aroma and a measured pour.",
    image: pourOver,
  },
  {
    name: "French Press",
    short: "French Press",
    intro: "An immersive brew that brings a fuller body and texture to the cup.",
    mood: "Body, texture and a slower immersion.",
    image: roast,
  },
  {
    name: "AeroPress",
    short: "AeroPress",
    intro: "A versatile brewing method that allows different approaches to extraction and cup profile.",
    mood: "Versatility and experimentation.",
    image: signatureDrink,
  },
  {
    name: "Cold Brew",
    short: "Cold Brew",
    intro: "Our cold brew is steeped for 36 hours. Enjoy it original or explore variations with orange juice, milk, tonic water or our distinctive spiced cold brew. Every variation follows the same 36-hour steeping process.",
    mood: "A smooth, slow-steeped and refreshing cup.",
    image: realIcedCoffee,
  },
  {
    name: "Vietnamese Phin Filter",
    short: "Vietnamese Phin Filter",
    intro: "A slow, traditional-style drip method that lets coffee fall gradually into the cup.",
    mood: "Patience and a gradual drip.",
    image: realLatteHeartBookshelf,
  },
] as const;

export const Route = createFileRoute("/brew-bar")({
  head: () => ({
    meta: [
      { title: "Brew Bar — Café Roastique" },
      { name: "description", content: "The ritual of extraction. V60, French Press, AeroPress, 36-hour Cold Brew and Vietnamese Phin Filter, brewed in front of you." },
      { property: "og:title", content: "Brew Bar — Café Roastique" },
      { property: "og:description", content: "V60, French Press, AeroPress, Cold Brew and Vietnamese Phin Filter — each a different way of listening." },
      { property: "og:url", content: "/brew-bar" },
      { property: "og:image", content: pourOver },
    ],
    links: [{ rel: "canonical", href: "/brew-bar" }],
  }),
  component: BrewBar,
});

function BrewBar() {
  return (
    <>
      <PageHeader
        eyebrow="Brew Bar"
        title="The Ritual of Extraction"
        subtitle="A cup of coffee is shaped by more than the beans. The method, the grind, the water and the time all influence what finally reaches the cup. At the Brew Bar, we make room for that process."
        image={pourOver}
        imageAlt="Pour-over stream hitting a coffee bed"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>We believe brewing should be experienced, not rushed.</>}
        supporting={
          <p>
            When you order a manual brew, we can prepare it in front of you so
            you can watch the coffee bloom and follow the process from the
            first pour to the finished cup.
          </p>
        }
      />

      <SplitFeature
        eyebrow="The Ritual"
        title="A universal pour"
        body={
          <p>
            Our pour-over is prepared using the V60, with coffee sourced from
            Nagaland. The method allows us to focus on the character of the
            coffee, one cup at a time.
          </p>
        }
        image={heroMountains}
        imageAlt="Misty highlands of Northeast India"
        reverse
      />

      <section className="py-14 md:py-20 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="eyebrow mb-4">The Methods</div>
          <h2 className="max-w-2xl font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            Five brewers. Five different ways of listening.
          </h2>
          <div className="mt-16 space-y-16">
            {METHODS.map((m, i) => (
              <article key={m.name} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="aspect-[4/5] overflow-hidden rounded-lg bg-background shadow-soft lg:rounded-xl">
                  <img
                    src={m.image}
                    alt={`${m.name} brewing method`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="eyebrow mb-3">Method 0{i + 1}</div>
                  <h3 className="font-serif text-3xl leading-tight md:text-4xl">{m.name}</h3>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">{m.intro}</p>
                  <dl className="mt-8 border-t border-border pt-6 text-sm">
                    <dt className="eyebrow mb-1">Choose it for</dt>
                    <dd>{m.mood}</dd>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-16 text-background md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <div className="eyebrow mb-4 text-background/60">A Comparison</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">Choose the cup you're in the mood for.</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg bg-background/15 sm:grid-cols-2 lg:grid-cols-5 lg:rounded-xl sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1">
            {METHODS.map((m, i) => (
              <article key={m.name} className="ease-editorial flex flex-col bg-foreground p-7 transition-colors duration-300 hover:bg-background/[0.06]">
                <div className="eyebrow text-background/60">0{i + 1}</div>
                <h3 className="mt-3 font-serif text-2xl leading-tight lg:min-h-[2.5em]">{m.short}</h3>
                <p className="mt-6 border-t border-background/15 pt-5 text-sm leading-relaxed text-background/70">
                  {m.mood}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="bg-dot-grid relative overflow-hidden rounded-xl border border-border bg-muted p-10 text-center shadow-soft lg:rounded-2xl lg:px-16 lg:py-14">
            <div className="eyebrow mb-4">Brew Method of the Month</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              A rotating exploration of a single method.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              Our Brew Method of the Month brings a little more attention to one
              brewing approach through monthly workshops and tasting sessions
              with Mushin Coffee House. It is an opportunity to learn, compare
              and experience coffee together.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 border-b border-current pb-1 text-sm tracking-wide transition-opacity hover:opacity-70"
            >
              Express Interest →
            </a>
          </div>
        </div>
      </section>

      <PullQuote
        quote="The best part of a brew is sometimes the time spent watching it come together."
        context="Brew Bar notes"
        tone="ink"
      />

      <MasonryGallery
        eyebrow="At the Counter"
        title="Grind, bloom, pour, rest."
        intro={
          <p>
            At the counter, the process is part of the experience. Watch the
            coffee bloom, follow the pour and take a moment before the first
            sip.
          </p>
        }
        images={[
          { src: realIcedCoffee, alt: "Iced coffee", span: "wide" },
          { src: roast, alt: "Coffee beans" },
          { src: realLatteHeartBookshelf, alt: "Latte with heart art" },
          { src: realLatteSmiley, alt: "Latte art with a smiley face" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
          { src: coffeeBag, alt: "Coffee bag on the counter", span: "wide" },
        ]}
      />

      <CTABand
        eyebrow="Ready to Pour"
        title="Pull up a stool at the counter."
        body={
          <p>
            Join us at the Brew Bar and discover how a different method can
            change the way you experience coffee.
          </p>
        }
        image={interior}
        ctas={[
          { label: "Plan Your Visit", to: "/visit" },
          { label: "Explore Our Coffees", to: "/coffee" },
        ]}
      />
    </>
  );
}
