import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { LocationBlock } from "@/components/site/LocationBlock";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { HowItWorks } from "@/components/site/HowItWorks";
import { CTABand } from "@/components/site/CTABand";
import { SITE } from "@/content/site";

import interior from "@/assets/interior.jpg";

import realInterior from "@/assets/interior/3.jpg";
import realGuestsAtTable from "@/assets/interior/4.jpg";
import realLatteHeart from "@/assets/interior/18.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";
import realMomos from "@/assets/interior/19.jpg";
import realCoffeeAndPastry from "@/assets/interior/31.jpg";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit — Café Roastique" },
      { name: "description", content: "Visit Café Roastique in Sector 104, Noida. Open every day, 8:00 AM – 11:00 PM. Walk-ins welcome, dedicated parking, nearest metro Botanical Garden." },
      { property: "og:title", content: "Visit — Café Roastique" },
      { property: "og:description", content: "Address, hours, parking, reservations and a few small things to know before you visit." },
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
        subtitle="A little away from the rush, a little closer to yourself."
        image={interior}
        imageAlt="Warm interior of Café Roastique"
      />

      <EditorialStatement
        eyebrow="Sector 104, Noida"
        statement={
          <>
            Specialty coffee, food from different corners of the world and a
            community of familiar faces, together in one room.
          </>
        }
        supporting={
          <>
            <p>
              Find us in Sector 104, Noida. Whether you are stopping by for your
              morning coffee, meeting friends, discovering something new or
              simply looking for a place to spend some time, there is a seat
              waiting for you.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em]">
              Open every day · 8:00 AM – 11:00 PM
            </p>
          </>
        }
      />

      <LocationBlock
        title="The Café"
        eyebrow="Find Us"
        tone="muted"
        intro={
          <p>
            Café Roastique is located in Sector 104, Noida, with dedicated
            parking for café visitors.
          </p>
        }
        notes={[
          "The nearest metro station is Botanical Garden Metro Station.",
          "Walk in whenever you feel like it. You don't need a reservation to visit us.",
        ]}
      />

      <MasonryGallery
        eyebrow="The Space"
        title="A quiet, unhurried room."
        intro={
          <>
            <p>
              We built Roastique to feel comfortable, not formal. A place where
              you can settle in with a coffee, share a meal, open a book, meet
              someone or spend an afternoon doing absolutely nothing in
              particular.
            </p>
            <p>
              There is room for conversations, work, reading, games and
              gatherings. You can come alone or bring your favourite people
              along. We don't believe every café visit needs an agenda.
              Sometimes, having a good cup of coffee and a comfortable place to
              sit is enough.
            </p>
          </>
        }
        images={[
          { src: realInterior, alt: "The café's seating area", span: "wide" },
          { src: realLatteHeart, alt: "Latte with heart art" },
          { src: realIcedCoffee, alt: "Iced coffee" },
          { src: realGuestsAtTable, alt: "Guests at a table", span: "wide" },
          { src: realMomos, alt: "A plated dish from the menu" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
        ]}
      />

      <HowItWorks
        eyebrow="What to Expect"
        title="A slow greeting and a warm room"
        steps={[
          { title: "Walk in", description: "Come whenever you like. We welcome walk-in guests throughout the day." },
          { title: "Reserve a table", description: "If you prefer to plan ahead, you can reserve a table through Swiggy or Zomato." },
          { title: "Find your corner", description: "Choose a comfortable spot, explore the menu and let us know if you need a recommendation." },
          { title: "Stay awhile", description: "There is no minimum order or time limit for sitting at the café. Take the time you need." },
        ]}
      />

      <section className="bg-muted py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <div className="eyebrow mb-3">Plan Your Visit</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">A few small things.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Opening hours", "We are open seven days a week, from 8:00 AM to 11:00 PM."],
              ["Parking", "Dedicated parking is available for Café Roastique visitors."],
              ["Working and reading", "Laptops and books are welcome. You can spend time working, reading or simply enjoying your coffee."],
              ["Calls and conversations", "We encourage a comfortable environment for everyone. If you need to take a call, please step outside so others can enjoy their time without disturbance."],
              ["Events and gatherings", "From book clubs and board games to biker meetups, workshops and private celebrations, there is always room for a good idea. Get in touch with us to discuss organising something at Roastique."],
              ["Reservations", "Walk-ins are always welcome. For table reservations, you can also find us on Swiggy and Zomato."],
            ].map(([label, text]) => (
              <article key={label} className="border border-border bg-background p-8">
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
        body={
          <>
            <p>
              Some occasions deserve a place of their own. Whether you are
              planning a birthday, a small celebration, a community gathering, a
              workshop or a private meetup, we'd love to hear your idea.
            </p>
            <p>
              Tell us what you have in mind, your preferred date and time, and
              how many people you expect. We'll discuss the arrangements and
              help you plan the gathering.
            </p>
            <p>For table reservations, you can also find us on Swiggy and Zomato.</p>
          </>
        }
        image={interior}
        tone="ink"
        ctas={[
          { label: "Enquire About an Event", to: "/contact" },
          { label: "Message Us on WhatsApp", href: SITE.whatsappUrl },
        ]}
      />

      <EditorialStatement
        eyebrow={`${SITE.name} · ${SITE.brandLine}`}
        statement={<>Come as you are. Leave when you're ready.</>}
      />
    </>
  );
}
