import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SplitFeature } from "@/components/site/SplitFeature";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { PullQuote } from "@/components/site/PullQuote";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { CTABand } from "@/components/site/CTABand";

import founder from "@/assets/founder.jpg";
import terroir from "@/assets/terroir.jpg";
import projectNe from "@/assets/project-ne.jpg";
import roast from "@/assets/roast.jpg";
import heroMountains from "@/assets/hero-mountains.jpg";
import pourOver from "@/assets/pour-over.jpg";
import interior from "@/assets/interior.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import realInterior from "@/assets/interior/3.jpg";
import realGuestsAtTable from "@/assets/interior/4.jpg";
import realCounterRoom from "@/assets/interior/27.jpg";
import realHalloweenCrowd from "@/assets/interior/9.jpg";
import realTeamMeeting from "@/assets/interior/15.jpg";
import realGameNight from "@/assets/interior/16.jpg";
import realWinterCandid from "@/assets/interior/22.jpg";
import realWinterGuest from "@/assets/interior/28.jpg";
import realExteriorQuiet from "@/assets/interior/21.jpg";
import realExteriorSign from "@/assets/interior/26.jpg";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Café Roastique" },
      { name: "description", content: "From the mountains of Northeast India to your cup — the story behind Café Roastique." },
      { property: "og:title", content: "Our Story — Café Roastique" },
      { property: "og:description", content: "The founding story, philosophy, and people behind Café Roastique." },
      { property: "og:url", content: "/our-story" },
      { property: "og:image", content: founder },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/our-story" }],
  }),
  component: OurStory,
});

function OurStory() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="From Road to Cup"
        subtitle="A quiet, unhurried conversation kept with the coffee terrains of Northeast India."
        image={founder}
        imageAlt="A figure walking a misty plantation path at dawn"
      />

      <EditorialStatement
        eyebrow="The Founder"
        statement={<>Café Roastique began as a personal detour — a long drive into the highlands, a slower drive back.</>}
        supporting={
          <p>
            What began as curiosity became a practice: sourcing quietly, roasting
            honestly, and building a room in which good coffee could speak for
            itself. The founder's name and portrait will appear here once they
            are ready to be shared.
          </p>
        }
      />

      <SplitFeature
        eyebrow="How it began"
        title="A road that kept returning"
        body={
          <>
            <p>
              The first trip was almost accidental — a recommendation from a
              grower, a long drive, a longer wait for the mist to lift.
            </p>
            <p>
              What we found were coffees that carried a quiet, unforced
              elegance — and a community of producers who had been doing
              exceptional work for generations, without ceremony.
            </p>
            <p>
              Café Roastique began as a way to hold that work carefully —
              first with a small counter, then with a roastery, then with a
              longer, slower commitment to the region.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Layered Northeast Indian highlands"
      />

      <SplitFeature
        eyebrow="Discovering specialty coffee"
        title="A cup that changed the question"
        body={
          <>
            <p>
              Somewhere along the way, a single cup rearranged the priorities:
              a washed lot, brewed simply, tasting of stone fruit and cocoa,
              with a clarity that felt closer to a landscape than a drink.
            </p>
            <p>
              From there, the question stopped being <em>what coffee to sell</em>
              and became <em>which coffees deserve a longer conversation, and
              how do we keep it honest.</em>
            </p>
          </>
        }
        image={pourOver}
        imageAlt="A slow pour into a glass server"
        reverse
        tone="muted"
      />

      <PullQuote
        quote="A good cup is a very specific place, arriving on time."
        attribution="Placeholder — founder's notebook"
        tone="ink"
      />

      <SplitFeature
        eyebrow="Becoming Café Roastique"
        title="From a counter, to a practice"
        body={
          <>
            <p>
              The first counter was small, intentional, and quiet on purpose —
              a single espresso machine, a single grinder, a small shelf of
              coffees from partner producers.
            </p>
            <p>
              Over time, the counter grew into a roastery, the roastery into a
              way of working, and the way of working into a brand — but the
              starting point never really moved.
            </p>
          </>
        }
        image={realCounterRoom}
        imageAlt="The Café Roastique storefront, lit up in the evening"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>Mountains &amp; coffee — the same conversation, at two altitudes.</>}
        supporting={
          <p>
            Coffee, for us, is a way to keep a very specific place — its
            weather, its shade, its people — inside a cup that will be drunk
            somewhere else, calmly, without hurry. A bridge, not a commodity.
          </p>
        }
        tone="muted"
      />

      <SplitFeature
        eyebrow="Northeast India"
        title="Choosing a region, then staying there"
        body={
          <>
            <p>
              Northeast India is not new to coffee — it is new to the language
              the world uses for coffee. Steep elevations, monsoon mist, and
              native shade give the region a quiet, distinct character.
            </p>
            <p>
              We chose to work almost entirely in this region, with a small
              number of smallholder producers, and to keep returning — season
              after season — rather than moving on.
            </p>
          </>
        }
        image={projectNe}
        imageAlt="A grower's hands cupping ripe coffee cherries"
        reverse
        ctaLabel="Explore Project NE"
        ctaTo="/project-ne"
      />

      <section className="bg-dot-grid py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="eyebrow mb-6 text-center">Milestones</div>
          <h2 className="mx-auto max-w-2xl text-center font-serif text-3xl leading-tight md:text-4xl">
            An editorial timeline
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
            Chapters, not dates. Actual years and details will replace the
            placeholders below as they are confirmed.
          </p>
          <ol className="relative mt-16 space-y-12">
            <div aria-hidden className="absolute top-7 bottom-7 left-7 w-px bg-border" />
            {[
              { label: "The First Trip", text: "A first drive into the highlands of Northeast India — a slow conversation with growers, kept over several seasons before a single bean was bought.", image: heroMountains, alt: "Misty highland road" },
              { label: "The First Roast", text: "A borrowed drum, a handful of green coffee, and a long search for the profile that would let each origin keep speaking for itself.", image: roast, alt: "Roasted beans cooling" },
              { label: "The First Counter", text: "A single espresso machine, a single grinder, and a quiet room built around a short, deliberate list of coffees.", image: interior, alt: "Café Roastique interior" },
              { label: "Project NE Begins", text: "A longer, formal commitment to the producers and terroir of the region — direct relationships instead of a supply chain.", image: projectNe, alt: "Grower's hands with coffee cherries" },
              { label: "The Brew Bar", text: "A second room takes shape, built around manual brewing as a serious practice of its own — five methods, one counter.", image: pourOver, alt: "Pour-over brewing" },
              { label: "What's Next", text: "Coffee packaged for home, and one or two more producer partnerships in Northeast India — kept at the same unhurried pace.", image: coffeeBag, alt: "Bag of Café Roastique coffee" },
            ].map((m, i, arr) => (
              <li key={m.label} className="relative flex gap-6 md:gap-8">
                <div className="ease-editorial relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-background font-serif text-lg text-accent shadow-soft">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  className={`flex flex-1 flex-wrap items-center justify-between gap-6 md:flex-nowrap md:gap-10 ${
                    i < arr.length - 1 ? "border-b border-border pb-10" : ""
                  }`}
                >
                  <div className="max-w-xl">
                    <div className="eyebrow mb-2">{m.label}</div>
                    <p className="font-serif text-xl leading-snug md:text-2xl">{m.text}</p>
                  </div>
                  <div className="hidden h-28 w-28 shrink-0 overflow-hidden rounded-lg shadow-soft sm:block">
                    <img
                      src={m.image}
                      alt={m.alt}
                      loading="lazy"
                      className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] hover:scale-[1.06]"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SplitFeature
        eyebrow="Evolution"
        title="What the brand became"
        body={
          <>
            <p>
              Café Roastique started as a coffee project and slowly became a
              small hospitality practice — a way of running a room, choosing
              music, laying a counter, and answering a question at the bar.
            </p>
            <p>
              The work now sits across three quiet disciplines: sourcing,
              roasting, and hospitality — held together by the same tone of
              voice.
            </p>
          </>
        }
        image={roast}
        imageAlt="Roasted beans in a cooling tray"
        reverse
        tone="muted"
      />

      <MasonryGallery
        eyebrow="A Visual Diary"
        title="Mountains. Room. Cup."
        images={[
          { src: realInterior, alt: "Café interior seating" },
          { src: realExteriorSign, alt: "The storefront at night" },
          { src: realGuestsAtTable, alt: "Guests at a table" },
          { src: realHalloweenCrowd, alt: "A full room at the counter" },
          { src: realExteriorQuiet, alt: "The storefront and outdoor seating" },
          { src: realTeamMeeting, alt: "A team gathering inside" },
          { src: realGameNight, alt: "An evening at the tables" },
          { src: realWinterCandid, alt: "A guest settled in for the evening" },
          { src: realWinterGuest, alt: "A quiet moment at the counter" },
        ]}
      />

      <PullQuote
        quote="This is not a supply chain. It is a long conversation, kept over many seasons."
        attribution="Placeholder — partner reflection"
        tone="muted"
      />

      <SplitFeature
        eyebrow="Where this is heading"
        title="A slower, wider practice"
        body={
          <>
            <p>
              The next chapters are being written carefully — more producer
              partnerships in Northeast India, packaged coffee for home, and a
              small number of thoughtful café rooms that carry the same tone.
            </p>
            <p>
              We are choosing, on purpose, not to publish specifics until they
              are real. What we can say is that the horizon is long, and the
              pace is intentional.
            </p>
          </>
        }
        image={heroMountains}
        imageAlt="Layered highland ridges"
      />

      <CTABand
        eyebrow="Continue"
        title="Taste the story, and where it comes from."
        image={roast}
        ctas={[
          { label: "Experience Our Coffees", to: "/coffee" },
          { label: "Read Project NE", to: "/project-ne" },
        ]}
      />
    </>
  );
}