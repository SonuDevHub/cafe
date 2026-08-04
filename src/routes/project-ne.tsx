import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { SplitFeature } from "@/components/site/SplitFeature";
import { HowItWorks } from "@/components/site/HowItWorks";
import { PillarList } from "@/components/site/PillarList";
import { PullQuote } from "@/components/site/PullQuote";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { CTABand } from "@/components/site/CTABand";

import projectNe from "@/assets/project-ne.jpg";
import terroir from "@/assets/terroir.jpg";
import heroMountains from "@/assets/hero-mountains.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import roast from "@/assets/roast.jpg";
import founder from "@/assets/founder.jpg";
import interior from "@/assets/interior.jpg";

export const Route = createFileRoute("/project-ne")({
  head: () => ({
    meta: [
      { title: "Project NE — Café Roastique" },
      { name: "description", content: "Rooted in the highlands. Shared with the world. Our long-form commitment to the coffee terrains of Northeast India." },
      { property: "og:title", content: "Project NE — Café Roastique" },
      { property: "og:description", content: "A working practice of direct partnership, cultural respect, and exceptional coffee from Northeast India." },
      { property: "og:url", content: "/project-ne" },
      { property: "og:image", content: projectNe },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/project-ne" }],
  }),
  component: ProjectNe,
});

function ProjectNe() {
  return (
    <>
      <PageHeader
        eyebrow="Project NE"
        title="Rooted in the Highlands"
        subtitle="A long-form working practice built slowly around the coffee terrains of Nagaland."
        image={projectNe}
        imageAlt="A grower's hands holding freshly picked coffee cherries"
      />

      <EditorialStatement
        eyebrow="What Project NE is"
        statement={<>A practice, not a programme — kept slowly, in one region, with a small group of people.</>}
        supporting={
          <p>
            Project NE is our long-form working relationship with the coffee
            terrains of Northeast India. It is a way of sourcing, roasting,
            and telling stories. The specific figures, farm names, and impact
            claims on this page are placeholders until they can be verified.
          </p>
        }
      />

      <SplitFeature
        eyebrow="Nagaland"
        title="A quiet coffee country, hiding in plain sight."
        body={
          <>
            <p>
              Nagaland sits at the centre of our origin work — a hill state in
              the Northeast of India, where coffee grows on smallholder plots
              between other crops, under native shade, at elevations that keep
              the cherries ripening slowly.
            </p>
            <p>
              The coffees here are not new. What is new is the attention: a
              generation of growers now working with the specialty market on
              their own terms.
            </p>
          </>
        }
        image={heroMountains}
        imageAlt="A layered ridge line in the highlands of Nagaland"
      />

      <SplitFeature
        eyebrow="Landscape &amp; Terroir"
        title="A place that shapes the cup"
        body={
          <>
            <p>
              Steep elevations, mineral-rich soils, and long monsoon seasons
              give the coffees of the region a distinct character — quiet
              sweetness, gentle acidity, and a finish that lingers.
            </p>
            <p>
              The notes we see in the cup — wild honey, dark chocolate, stone
              fruit — are not decoration. They are the landscape, translated.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Layered mountains of Northeast India"
        reverse
        tone="muted"
      />

      <SplitFeature
        eyebrow="Meet the Producers"
        title="Producers, held by name."
        body={
          <>
            <p>
              Our partner producers work small plots at high altitude, often
              across generations, using methods that pre-date the language we
              now use to describe them.
            </p>
            <p>
              Specific names, farms, and family stories will be introduced
              here as consents and details are confirmed. Nothing on this
              page is presented as a claim on their behalf.
            </p>
          </>
        }
        image={founder}
        imageAlt="A figure walking a misty plantation path"
      />

      <PullQuote
        quote="The coffee has always been here. The conversation is what is new."
        attribution="Placeholder — producer reflection"
        tone="muted"
      />

      <HowItWorks
        eyebrow="The Origin Journey"
        title="From seed, to cup, in five careful movements."
        intro="A working outline of how a Project NE coffee travels from a hillside in Nagaland to a cup on the counter."
        steps={[
          { title: "Heritage & Terroir", description: "A place shaped by altitude, monsoon, and native shade." },
          { title: "Selective Picking", description: "Ripe cherries only, hand-picked, sorted at origin." },
          { title: "Washed & Natural", description: "Two paths of processing, chosen for each lot's character." },
          { title: "Cupping & Selection", description: "Cupping at origin, then again at the roastery." },
          { title: "Transparent Trade", description: "Traceable lots, priced honestly, documented on the bag." },
        ]}
      />

      <PillarList
        eyebrow="Voices from the Field"
        title="The people behind the harvest"
        intro="Roles, not personalities — real portraits, names and stories will be introduced as producer consents are confirmed."
        pillars={[
          { label: "Grower", title: "A partner farmer", description: "A smallholder working a hillside plot under native shade." },
          { label: "Processing", title: "A hand at the drying patio", description: "A member of the team that washes, sorts, and dries the crop." },
          { label: "Agronomy", title: "A local agronomist", description: "A technician working with producers on quality and yield." },
          { label: "Roastery", title: "A voice from our roastery", description: "The person who profiles each lot, batch by batch." },
        ]}
        columns={4}
      />

      <SplitFeature
        eyebrow="Market Visibility"
        title="A quieter place, on a wider counter."
        body={
          <>
            <p>
              A large part of Project NE is simply visibility — putting
              Northeast Indian coffees on cupping tables, in cafés, and on
              packaged bags where they can be judged on their own terms.
            </p>
            <p>
              We do this by choosing to lead our own menu with the region, by
              telling the story on the bag, and by working with a small
              number of partners who agree to do the same.
            </p>
          </>
        }
        image={interior}
        imageAlt="A cupping table at the roastery"
        reverse
      />

      <SplitFeature
        eyebrow="Coffee Quality"
        title="Quality, kept between two rooms."
        body={
          <>
            <p>
              Quality here is a shared discipline — cupped once at origin, then
              again at the roastery, and calibrated back to producers so the
              feedback loop is short and specific.
            </p>
            <p>
              Every lot we buy has to earn its place on the shelf against the
              coffees we already trust.
            </p>
          </>
        }
        image={roast}
        imageAlt="Roasted beans being cupped"
        tone="muted"
      />

      <SplitFeature
        eyebrow="Taste the Origin"
        title="A single-origin, at the counter"
        body={
          <>
            <p>
              The current Project NE lot — a placeholder for the coffee on the
              shelf right now, which changes with the harvest.
            </p>
            <p>
              Small volume, honest labelling, and a producer story on the bag.
            </p>
          </>
        }
        image={coffeeBag}
        imageAlt="Kraft-paper coffee bag on a stone counter"
        reverse
        ctaLabel="Explore this coffee"
        ctaTo="/coffee"
      />

      <MasonryGallery
        eyebrow="A Photo Essay"
        title="Mountains. Harvest. Cup."
        images={[
          { src: heroMountains, alt: "Mountains", span: "wide" },
          { src: projectNe, alt: "Cherries in hand" },
          { src: terroir, alt: "Landscape" },
          { src: roast, alt: "Roasted beans", span: "wide" },
          { src: coffeeBag, alt: "Coffee bag" },
          { src: interior, alt: "Café interior" },
        ]}
      />

      <SplitFeature
        eyebrow="Where this is heading"
        title="A future café, and B2B partnerships"
        body={
          <>
            <p>
              We are preparing a dedicated Project NE room — a small café built
              around single-origin service from the region — and a short list
              of wholesale partnerships with cafés, hotels, and hospitality
              operators who want to serve these coffees seriously.
            </p>
            <p>
              Partners are chosen carefully. If this sounds like your room,
              write to us.
            </p>
          </>
        }
        image={founder}
        imageAlt="A café room being set up before service"
        ctaLabel="Partner with us"
        ctaTo="/contact"
        tone="muted"
      />

      <EditorialStatement
        eyebrow="The Long View"
        statement={<>A ten-year conversation, kept honestly, in one region.</>}
        supporting={
          <p>
            Project NE is designed to be a decade-long working relationship
            with Northeast Indian coffee — its people, its land, and its
            cups. The specifics are being built slowly, on purpose.
          </p>
        }
      />

      <CTABand
        eyebrow="Join the conversation"
        title="Find the coffee. Partner with us."
        image={terroir}
        ctas={[
          { label: "Find Our Coffee", to: "/coffee" },
          { label: "Partner With Us", to: "/contact" },
        ]}
      />
    </>
  );
}