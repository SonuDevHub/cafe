import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { SplitFeature } from "@/components/site/SplitFeature";
import { HowItWorks } from "@/components/site/HowItWorks";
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
import pourOver from "@/assets/pour-over.jpg";

// Publishing notes: Project NE currently sources from Nagaland, Meghalaya and
// Arunachal Pradesh only — never imply all eight Northeast states. Never
// disclose producer or estate names on this page.

export const Route = createFileRoute("/project-ne")({
  head: () => ({
    meta: [
      { title: "Project NE — Café Roastique" },
      { name: "description", content: "Rooted in the highlands. Connecting coffee from Nagaland, Meghalaya and Arunachal Pradesh with cafés, roasters and buyers in India and around the world." },
      { property: "og:title", content: "Project NE — Café Roastique" },
      { property: "og:description", content: "Connecting Northeast India's coffee with the world." },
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
        subtitle="Connecting Northeast India's coffee with the world."
        image={projectNe}
        imageAlt="A grower's hands holding freshly picked coffee cherries"
      />

      <EditorialStatement
        eyebrow="What Project NE is"
        statement={<>India shouldn't have to look beyond its borders to discover exceptional coffee.</>}
        supporting={
          <>
            <p>
              Some of India's most interesting coffees grow in its own
              northeastern highlands. Yet much of this coffee remains unfamiliar
              to the Indian market. Project NE exists to change that.
            </p>
            <p className="mt-4">
              We work with coffee estates and growers across Northeast India,
              sourcing distinctive coffees and connecting them with cafés,
              roasters, hospitality businesses and buyers in India and around
              the world.
            </p>
          </>
        }
      />

      <SplitFeature
        eyebrow="Northeast India"
        title="A quiet coffee country, hiding in plain sight."
        body={
          <>
            <p>
              India has a growing coffee culture. Consumers are exploring
              different origins, roasters are looking for distinctive lots, and
              cafés are increasingly interested in telling the stories behind
              the coffee they serve. Yet when people talk about exceptional
              coffee, the conversation often travels beyond India's borders.
            </p>
            <p>The Northeast has a different story to tell.</p>
            <p>
              Across Nagaland, Meghalaya and Arunachal Pradesh, coffee is grown
              in landscapes shaped by forests, hills, rainfall and diverse
              growing conditions. These origins hold distinctive coffees and
              considerable potential, but their identity and reach in the
              Indian market remain limited.
            </p>
            <p>
              Project NE wants to bring these coffees into the conversation, not
              as an alternative to international origins, but as exceptional
              Indian coffees that deserve to be discovered in their own right.
            </p>
          </>
        }
        image={heroMountains}
        imageAlt="A layered ridge line in the highlands of Northeast India"
      />

      <SplitFeature
        eyebrow="Landscape & Terroir"
        title="A place that shapes the cup"
        body={
          <>
            <p>
              Coffee is never just a bean. Its character begins with the place
              where it grows. The highlands of Northeast India offer a
              combination of elevation, climate, soil and growing environments
              that contribute to the individuality of their coffees.
            </p>
            <p>
              Our current sourcing connects us with origins in Nagaland,
              Meghalaya and Arunachal Pradesh. Each region has its own growing
              conditions, and every coffee has a story that deserves to be
              understood rather than reduced to a single regional description.
            </p>
            <dl className="grid gap-x-8 gap-y-5 border-t border-border pt-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow mb-1">Elevation</dt>
                <dd>Some coffees grown around 1,400 metres above sea level</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1">Species &amp; varietals</dt>
                <dd>100% Arabica, with varietals such as SL 9 and SL 15</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="eyebrow mb-1">In the cup, depending on the lot</dt>
                <dd>
                  Floral and juicy qualities, bright tanginess reminiscent of
                  tamarind, and sweetness that brings to mind ripe plum.
                </dd>
              </div>
            </dl>
            <p>
              These are not simply tasting notes. They are an invitation to
              experience a different side of Indian coffee.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Layered mountains of Northeast India"
        reverse
        tone="muted"
      />

      <SplitFeature
        eyebrow="Our Producers"
        title="Producers, held by name."
        body={
          <>
            <p>
              Behind every coffee is a grower, an estate, a harvest and a series
              of decisions that eventually find their way into the cup. We
              believe that building a meaningful coffee market begins with the
              people who produce it.
            </p>
            <p>
              Project NE works directly with estates and growers to source
              coffee and develop relationships that go beyond a one-time
              transaction. We want to understand the origins, the people, the
              growing conditions and the work that goes into each harvest.
            </p>
            <p>
              We also respect the privacy of our producer relationships. Not
              every name or commercial relationship needs to be publicly
              displayed for the work to have meaning.
            </p>
            <p>
              Our focus is on building relationships that create value for both
              producers and the businesses that bring their coffee to
              consumers.
            </p>
          </>
        }
        image={founder}
        imageAlt="A figure walking a misty plantation path"
      />

      <HowItWorks
        eyebrow="The Origin Journey"
        title="From seed, to cup, in five careful movements."
        outro="Our intention is to strengthen this journey through better connections, market understanding and collaboration across the supply chain."
        steps={[
          { title: "Growing at origin", description: "It begins with the land, the growing environment, the coffee plants and the people who look after them." },
          { title: "Harvesting", description: "The quality journey continues with the selection and harvesting of coffee cherries at the right stage of maturity." },
          { title: "Processing", description: "Processing plays an important role in developing the character of a coffee. Different approaches can create very different expressions in the cup." },
          { title: "Quality and selection", description: "Understanding the coffee through evaluation, consistency and quality assessment helps identify lots suited to different requirements and markets." },
          { title: "Sourcing and reaching the market", description: "We connect selected coffees with businesses and buyers, helping them move from their place of origin to cafés, roasters and coffee consumers." },
        ]}
      />

      <EditorialStatement
        eyebrow="The people behind the harvest"
        statement={<>The people behind the harvest deserve to be part of the conversation about where their coffee goes and how it is valued.</>}
        supporting={
          <>
            <p>
              Coffee from Northeast India is not defined by geography alone. It
              is shaped by the growers and estates working within these
              landscapes. Project NE works to build connections with the people
              behind the coffee, understand their requirements and create more
              opportunities for their produce to reach the right markets.
            </p>
            <p className="mt-4">
              We believe that the future of Northeast Indian coffee should
              involve more than selling individual lots. It should also involve
              recognition, stronger market access, better opportunities for
              producers and meaningful participation in the wider coffee
              industry.
            </p>
          </>
        }
        tone="muted"
      />

      <SplitFeature
        eyebrow="Market Visibility"
        title="A quieter place, on a wider counter."
        body={
          <>
            <p>
              Our starting point is Northeast India, but our ambition is not
              limited to one region or one market. We want coffee from these
              highlands to find its place on counters across India and beyond —
              in independent cafés, specialty coffee shops, roasteries, hotels,
              restaurants and other hospitality spaces.
            </p>
            <p>
              For Indian cafés, these coffees offer an opportunity to introduce
              customers to distinctive origins from within the country. For
              international buyers, they offer another perspective on India's
              coffee-growing potential. And for producers, a wider market can
              mean more opportunities to build recognition and sustainable
              commercial relationships.
            </p>
            <p>
              We want Northeast Indian coffee to be part of the everyday
              conversation around good coffee.
            </p>
          </>
        }
        image={interior}
        imageAlt="A café counter ready for service"
        reverse
      />

      <SplitFeature
        eyebrow="Coffee Quality"
        title="Quality, kept between two rooms."
        body={
          <>
            <p>
              There are two important sides to every coffee relationship: the
              people producing the coffee and the businesses bringing it to
              market. Both need to understand what they are working with.
            </p>
            <p>
              Our approach begins with understanding the coffee's origin,
              varietal, processing, available lot information and cup
              character. We then work to connect these details with the
              requirements of potential buyers and partners.
            </p>
            <p>
              We believe in clear conversations about quality, product
              specifications, availability and commercial expectations. Our
              goal is to build relationships where producers understand the
              opportunities in the market and buyers have the information they
              need to make informed sourcing decisions.
            </p>
          </>
        }
        image={roast}
        imageAlt="Coffee beans laid out for evaluation"
        tone="muted"
      />

      <PullQuote
        quote="Quality should not get lost between the place where coffee is produced and the place where it is served."
        tone="ink"
      />

      <SplitFeature
        eyebrow="Taste the Origin"
        title="A single-origin, at the counter"
        body={
          <>
            <p>
              Imagine introducing your customers to a coffee grown in the
              highlands of Northeast India. A coffee with its own origin, its
              own character and a story that begins much closer to home than
              many people expect.
            </p>
            <p>
              For cafés and roasters, Northeast Indian coffee can become a
              distinctive addition to a menu or coffee programme. It can be
              served as an espresso, prepared through manual brewing methods or
              introduced through curated tasting experiences.
            </p>
            <p>
              For coffee enthusiasts, it is an opportunity to explore Indian
              origins beyond the ones they may already know. We want more people
              to experience these coffees, ask questions about them and
              recognise the potential of the region.
            </p>
            <p>
              The journey from the highlands to the cup should not end at the
              border of the region.
            </p>
          </>
        }
        image={coffeeBag}
        imageAlt="Kraft-paper coffee bag on a stone counter"
        reverse
        ctaLabel="Explore our coffee"
        ctaTo="/coffee"
      />

      <MasonryGallery
        eyebrow="A Photo Essay"
        title="Mountains. Harvest. Cup."
        intro={
          <>
            <p>
              A coffee's journey connects landscapes, people, processing
              practices, trade and the final experience in the cup. At Project
              NE, we want to make that journey more visible.
            </p>
            <p>
              From the highlands where coffee is grown to the businesses that
              source it and the people who eventually drink it, every
              connection matters. Our work is about bringing these parts closer
              together, while keeping the identity of Northeast Indian coffee
              at the centre.
            </p>
          </>
        }
        images={[
          { src: heroMountains, alt: "Mountains", span: "wide" },
          { src: projectNe, alt: "Cherries in hand" },
          { src: terroir, alt: "Landscape" },
          { src: roast, alt: "Coffee beans", span: "wide" },
          { src: coffeeBag, alt: "Coffee bag" },
          { src: pourOver, alt: "A pour-over being brewed" },
        ]}
      />

      <SplitFeature
        eyebrow="Partnerships"
        title="A future café, and B2B partnerships"
        body={
          <>
            <p>Project NE is building a network around Northeast Indian coffee.</p>
            <p>
              We are currently sourcing and selling coffee from Nagaland,
              Meghalaya and Arunachal Pradesh, working directly with estates and
              growers, and looking for buyers and partners across India and
              international markets.
            </p>
            <p>We welcome conversations with:</p>
            <ul className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {[
                "Cafés and coffee shops",
                "Roasters",
                "Hotels and hospitality businesses",
                "International buyers and importers",
                "Estates and growers",
                "Institutions, investors and development partners",
              ].map((x) => (
                <li key={x} className="border-t border-border pt-2">
                  {x}
                </li>
              ))}
            </ul>
            <p>
              Whether you are looking for coffee, a sourcing relationship or a
              larger collaboration, we are open to conversations.
            </p>
          </>
        }
        image={founder}
        imageAlt="A misty plantation path in the highlands"
        ctaLabel="Partner with us"
        ctaTo="/contact"
        tone="muted"
      />

      <EditorialStatement
        eyebrow="The Long View"
        statement={<>We see an opportunity to build something that can grow with the region.</>}
        supporting={
          <>
            <p>
              We don't see Northeast Indian coffee as a passing trend or a niche
              story that needs to be marketed for a season. A stronger coffee
              ecosystem needs more than buyers. It needs better connections
              between producers and markets, awareness among consumers,
              opportunities for cultivation and processing development, and
              trade relationships that can create long-term value.
            </p>
            <p className="mt-4">
              Our long-term vision is to contribute to this ecosystem by working
              across the coffee value chain. We want to see more Northeast
              Indian coffee recognised within India, more producers connected
              to suitable markets, and more international businesses discovering
              what these highlands have to offer.
            </p>
            <p className="mt-4">
              There is a lot of work ahead. We are here to build those
              connections, one relationship and one coffee at a time.
            </p>
          </>
        }
      />

      <CTABand
        eyebrow="Join the conversation"
        title="Find the coffee. Partner with us."
        body={
          <>
            <p>
              Whether you are a café looking for a new origin, a roaster
              exploring Indian coffees, a buyer searching for distinctive lots,
              or a producer looking to connect with wider markets, we'd like to
              hear from you.
            </p>
            <p>Let's take Northeast Indian coffee further.</p>
          </>
        }
        image={terroir}
        ctas={[
          { label: "Explore Our Coffee", to: "/coffee" },
          { label: "Partner with Project NE", to: "/contact" },
        ]}
      />
    </>
  );
}
