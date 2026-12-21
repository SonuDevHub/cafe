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
import community from "@/assets/community.jpg";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Café Roastique" },
      { name: "description", content: "From road to cup — how travelling, tasting and the highlands of Northeast India shaped Café Roastique." },
      { property: "og:title", content: "Our Story — Café Roastique" },
      { property: "og:description", content: "How coffee traditions from around the world and Northeast Indian coffee came together at Café Roastique." },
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
        subtitle="Our story began with travelling, tasting and paying attention."
        image={founder}
        imageAlt="A figure walking a misty plantation path at dawn"
      />

      <EditorialStatement
        eyebrow="Where it began"
        statement={<>We wanted to create a place where people could experience coffee recipes and traditions from around the world, all under one roof.</>}
        supporting={
          <p>
            As we moved through different places, we kept discovering that
            every city and country had its own way of making and enjoying
            coffee. Yet much of the coffee conversation seemed to focus on beans
            alone.
          </p>
        }
      />

      <SplitFeature
        eyebrow="How it began"
        title="A road that kept returning"
        body={
          <>
            <p>
              The idea of Café Roastique took shape during a journey through
              the Himalayas. We kept returning to one thought: what if there
              were a place that felt comfortable and familiar, somewhere you
              could come without needing a reason?
            </p>
            <p>
              Not another café defined only by its interiors, but a place that
              felt a little like home.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Layered Himalayan highlands"
      />

      <SplitFeature
        eyebrow="Beyond the usual menu"
        title="A cup that changed the question"
        body={
          <>
            <p>
              We began to look beyond the usual coffee menu. Different cultures
              have developed their own recipes, rituals and ways of bringing
              coffee into everyday life.
            </p>
            <p>
              We wanted to explore those traditions and create our own fusions,
              while keeping the coffee itself at the centre of the experience.
            </p>
          </>
        }
        image={pourOver}
        imageAlt="A slow pour into a glass server"
        reverse
        tone="muted"
      />

      <SplitFeature
        eyebrow="Becoming Café Roastique"
        title="From a counter, to a practice"
        body={
          <>
            <p>
              The counter became a place to explore. We built a menu around
              coffee recipes, brewing methods and flavours that invite
              curiosity.
            </p>
            <p>
              We also wanted the people behind the counter to know the people
              in front of it — to remember a usual order, share a
              recommendation and make room for conversations.
            </p>
          </>
        }
        image={realCounterRoom}
        imageAlt="The Café Roastique storefront, lit up in the evening"
      />

      <SplitFeature
        eyebrow="Northeast India"
        title="Choosing a region, then staying there"
        body={
          <>
            <p>
              One of our introductions to coffee from Northeast India changed
              the direction of our work. We were impressed by the character and
              potential of these coffees, and by how little recognition they
              received in their own country.
            </p>
            <p>
              We decided to make Northeast Indian coffee central to what we do
              and to help more people discover it.
            </p>
          </>
        }
        image={projectNe}
        imageAlt="A grower's hands cupping ripe coffee cherries"
        reverse
        tone="muted"
        ctaLabel="Explore Project NE"
        ctaTo="/project-ne"
      />

      <section className="bg-dot-grid py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="eyebrow mb-6 text-center">Milestones</div>
          <h2 className="mx-auto max-w-2xl text-center font-serif text-3xl leading-tight md:text-4xl">
            An editorial timeline
          </h2>
          <ol className="relative mt-16 space-y-12">
            <div aria-hidden className="absolute top-7 bottom-7 left-7 w-px bg-border" />
            {[
              { label: "The journeys", text: "Discovering coffee recipes and traditions across places.", image: heroMountains, alt: "Misty highland road" },
              { label: "The mountain idea", text: "Imagining a café that feels like home.", image: terroir, alt: "Layered Himalayan ridges" },
              { label: "The first counter", text: "Bringing global coffee inspirations together.", image: interior, alt: "Café Roastique interior" },
              { label: "The Northeast connection", text: "Discovering the potential of Indian highland coffee.", image: projectNe, alt: "Grower's hands with coffee cherries" },
              { label: "The community", text: "Seeing people and groups make the café their own.", image: community, alt: "Guests gathered around coffee" },
              { label: "The wider purpose", text: "Connecting Café Roastique with the work of Project NE.", image: coffeeBag, alt: "A bag of Northeast Indian coffee" },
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
              Café Roastique became a meeting point for coffee, food, community
              and curiosity. People arrived for a cup, a gathering or a new
              experience; many became regulars.
            </p>
            <p>
              The café grew into a place where different communities could
              share the same room without needing to share the same interests.
            </p>
          </>
        }
        image={realHalloweenCrowd}
        imageAlt="A full room of guests at the café"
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
        quote="The mountains gave us the idea. The room gave it a home. The cup gives people a reason to return."
        tone="muted"
      />

      <SplitFeature
        eyebrow="Where this is heading"
        title="A slower, wider practice"
        body={
          <>
            <p>
              In a fast-moving world, we want to offer a moment of pause. Every
              coffee has an identity, but it is difficult to notice that
              identity when we are always rushing.
            </p>
            <p>
              We have created our fusions with coffee; now it is your turn to
              create <strong className="font-medium">#YourFusionStory</strong>.
            </p>
          </>
        }
        image={heroMountains}
        imageAlt="Layered highland ridges"
      />

      <CTABand
        eyebrow="Continue"
        title="Taste the story, and where it comes from."
        body={
          <p>
            Explore the coffee, discover its origins and find your own way into
            the Roastique story.
          </p>
        }
        image={terroir}
        ctas={[
          { label: "Experience Our Coffees", to: "/coffee" },
          { label: "Read Project NE", to: "/project-ne" },
        ]}
      />
    </>
  );
}
