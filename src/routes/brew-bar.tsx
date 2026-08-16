import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { HowItWorks } from "@/components/site/HowItWorks";
import { SplitFeature } from "@/components/site/SplitFeature";
import { PullQuote } from "@/components/site/PullQuote";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { CTABand } from "@/components/site/CTABand";

import pourOver from "@/assets/pour-over.jpg";
import roast from "@/assets/roast.jpg";
import interior from "@/assets/interior.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";

import realLatteHeartBookshelf from "@/assets/interior/20.jpg";
import realLatteSmiley from "@/assets/interior/5.jpg";
import realCoffeeAndPastry from "@/assets/interior/32.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";

const METHODS = [
  { name: "V60", body: 2, clarity: 5, brew: "3:00", ritual: "Bloom, spiral, wait.", profile: "Bright, articulate, clean.", intro: "The V60 rewards attention. A conical dripper that leans into clarity — floral, tea-like, precise." },
  { name: "Vietnamese Phin Filter", body: 4, clarity: 3, brew: "5:00", ritual: "Drip, steady and slow.", profile: "Rich, dark, patient.", intro: "A small metal chamber that asks you to wait. The phin filter drips at its own tempo — sweet, concentrated, and unhurried." },
  { name: "French Press", body: 5, clarity: 2, brew: "4:00", ritual: "Steep. Break. Press.", profile: "Full-bodied, textural, generous.", intro: "The oldest conversation. A press that keeps the oils, the body, and the mood of the beans." },
  { name: "AeroPress", body: 3, clarity: 4, brew: "1:30", ritual: "Compact, precise, playful.", profile: "Concentrated, versatile.", intro: "A small workshop in a tube. The recipe changes; the discipline stays." },
] as const;

export const Route = createFileRoute("/brew-bar")({
  head: () => ({
    meta: [
      { title: "Brew Bar — Café Roastique" },
      { name: "description", content: "The ritual of extraction. Four manual brewing methods, served with intention." },
      { property: "og:title", content: "Brew Bar — Café Roastique" },
      { property: "og:description", content: "V60, Vietnamese Phin Filter, French Press, and AeroPress — each a different conversation with water." },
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
        subtitle="Four conversations with water, poured slowly — one deliberate cup at a time."
        image={pourOver}
        imageAlt="Pour-over stream hitting a coffee bed"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>Every brewing method is a conversation between water, time, and grind.</>}
        supporting={<p>We serve manual coffee because the process is inseparable from the cup. Slow work, done in front of you, offered without hurry.</p>}
      />

      <HowItWorks
        eyebrow="The Ritual"
        title="A universal pour"
        intro="A pour-over is the same, everywhere, in its essence. Four small movements. Watch them once and they belong to you."
        steps={[
          { title: "Bloom", description: "A first, careful pour. The coffee wakes up. Thirty seconds of quiet." },
          { title: "Build", description: "A slow spiral. The bed rises, breathes, and asks for more." },
          { title: "Draw", description: "The final pour, poured to a rhythm. Small, patient, unhurried." },
          { title: "Rest", description: "A minute before the first sip. The cup finishes on its own." },
        ]}
      />

      <section className="py-14 md:py-20 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="eyebrow mb-4">The Methods</div>
          <h2 className="max-w-2xl font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            Four brewers. Four different ways of listening.
          </h2>
          <div className="mt-16 space-y-16">
            {METHODS.map((m, i) => (
              <article key={m.name} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="aspect-[4/5] overflow-hidden rounded-lg bg-background shadow-soft lg:rounded-xl">
                  <img
                    src={i % 2 ? roast : pourOver}
                    alt={`${m.name} brewing method`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="eyebrow mb-3">Method 0{i + 1}</div>
                  <h3 className="font-serif text-3xl leading-tight md:text-4xl">{m.name}</h3>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">{m.intro}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm">
                    <div>
                      <dt className="eyebrow mb-1">Ritual</dt>
                      <dd>{m.ritual}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow mb-1">Profile</dt>
                      <dd>{m.profile}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow mb-1">Brew Time</dt>
                      <dd className="tabular-nums">{m.brew}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow mb-1">Suggested Pairing</dt>
                      <dd>House Highland Single Origin</dd>
                    </div>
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
          <div className="grid gap-px overflow-hidden rounded-lg bg-background/15 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-xl">
            {METHODS.map((m, i) => (
              <article key={m.name} className="ease-editorial flex flex-col bg-foreground p-7 transition-colors duration-300 hover:bg-background/[0.06]">
                <div className="flex items-start justify-between gap-4">
                  <div className="eyebrow text-background/60">0{i + 1}</div>
                  <div className="font-serif text-2xl tabular-nums text-background/60">{m.brew}</div>
                </div>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{m.name}</h3>
                <div className="mt-7 space-y-5">
                  <Meter label="Body" value={m.body} />
                  <Meter label="Clarity" value={m.clarity} />
                </div>
                <p className="mt-7 border-t border-background/15 pt-5 text-sm text-background/70">
                  {m.ritual}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SplitFeature
        eyebrow="Water"
        title="The ingredient we think about the most"
        body={
          <>
            <p>
              Ninety-eight percent of a cup of coffee is water. Everything else
              is negotiation.
            </p>
            <p>
              We filter, mineralise, and hold the water at a stable temperature.
              A quiet, technical detail — and one of the most important
              decisions on the counter.
            </p>
          </>
        }
        image={pourOver}
        imageAlt="Water droplet, macro"
        tone="muted"
      />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="bg-dot-grid relative overflow-hidden rounded-xl border border-border bg-muted p-10 text-center shadow-soft lg:rounded-2xl lg:px-16 lg:py-14">
            <div className="eyebrow mb-4">Brew Method of the Month</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              A rotating exploration of a single method.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              A small, curious group meets once a month at the counter to work
              through one brewer in detail. Cuppings, comparisons, and unhurried
              conversation.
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
        quote="A pour-over is a small, exact patience — the kind that rewards you for staying to watch it finish."
        attribution="Placeholder — Brew Bar notes"
        tone="ink"
      />

      <MasonryGallery
        eyebrow="At the Counter"
        title="Grind, bloom, pour, rest."
        images={[
          { src: realIcedCoffee, alt: "Iced coffee", span: "wide" },
          { src: roast, alt: "Roasted beans" },
          { src: realLatteHeartBookshelf, alt: "Latte with heart art" },
          { src: realLatteSmiley, alt: "Latte art with a smiley face" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
          { src: coffeeBag, alt: "Coffee bag on the counter", span: "wide" },
        ]}
      />

      <CTABand
        eyebrow="Ready to Pour"
        title="Pull up a stool at the counter."
        image={interior}
        ctas={[
          { label: "Visit the Brew Bar", to: "/visit" },
          { label: "Explore Our Coffees", to: "/coffee" },
        ]}
      />
    </>
  );
}

function Meter({ label, value, max = 5 }: { label: string; value: number; max?: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-background/60">
        <span>{label}</span>
        <span className="tabular-nums text-background/80">
          {value}/{max}
        </span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-background/15">
        <div
          className="ease-editorial h-full rounded-full bg-primary transition-[width] duration-700"
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  );
}