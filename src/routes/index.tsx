import { createFileRoute } from "@tanstack/react-router";
import { Coffee, GraduationCap, Mountain, Building2, Users, ShoppingBag } from "lucide-react";
import { CinematicHero } from "@/components/site/CinematicHero";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { SplitFeature } from "@/components/site/SplitFeature";
import { EditorialProductRow } from "@/components/site/EditorialProductRow";
import { WorldMap } from "@/components/site/WorldMap";
import { PillarList } from "@/components/site/PillarList";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { PullQuote } from "@/components/site/PullQuote";
import { LocationBlock } from "@/components/site/LocationBlock";
import { JournalCard } from "@/components/site/JournalCard";
import { JOURNAL_POSTS } from "@/content/journal";
import { SITE } from "@/content/site";

import heroMountains from "@/assets/hero-mountains.jpg";
import founder from "@/assets/founder.jpg";
import terroir from "@/assets/terroir.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import pourOver from "@/assets/pour-over.jpg";
import food from "@/assets/food.jpg";
import realLatteSmiley from "@/assets/interior/5.jpg";
import realBikerMeetup from "@/assets/interior/10.jpg";
import realGameNight from "@/assets/interior/16.jpg";

import realInterior from "@/assets/interior/3.jpg";
import realGuestsAtTable from "@/assets/interior/4.jpg";
import realLatteHeart from "@/assets/interior/18.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";
import realMomos from "@/assets/interior/19.jpg";
import realCoffeeAndPastry from "@/assets/interior/31.jpg";
import realWinterGuest from "@/assets/interior/22.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Café Roastique — The Perfect Fusion of Mountains & Coffee" },
      {
        name: "description",
        content:
          "Specialty coffee rooted in Northeast India. Discover our brew bar, single-origin coffees, workshops, and Project NE.",
      },
      { property: "og:title", content: "Café Roastique — The Perfect Fusion of Mountains & Coffee" },
      {
        property: "og:description",
        content:
          "Specialty coffee rooted in Northeast India. Discover our brew bar, single-origin coffees, workshops, and Project NE.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroMountains },
      { name: "twitter:image", content: heroMountains },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <CinematicHero
        image={heroMountains}
        imageAlt="Misty Northeast Indian highlands emerging from morning fog"
        priority
        eyebrow="Café Roastique · Noida"
        title={<>The Perfect Fusion of<br />Mountains &amp; Coffee</>}
        subtitle="A quiet retreat for specialty coffee, sensory craft, and stories from the highlands of Northeast India."
      />

      <EditorialStatement
        eyebrow="A Philosophy"
        statement={<>Coffee is not just a drink. It is a journey from the mountain mist to your cup.</>}
        supporting={
          <p>
            Coffee carries the character of the place it comes from, the
            traditions that shape it and the people who bring it to life. At
            Café Roastique, we explore that journey through carefully selected
            coffee from Northeast India, recipes inspired by coffee cultures
            around the world and a space built for people to slow down and
            connect.
          </p>
        }
      />

      <SplitFeature
        eyebrow="Our Story"
        title="A journey that began on a mountain path"
        body={
          <>
            <p>
              Café Roastique began with a simple thought: coffee could be more
              than a familiar menu of espresso drinks. Every place has its own
              coffee traditions, recipes and rituals, yet conversations about
              coffee often begin and end with the beans. We wanted to bring
              those stories together in one place.
            </p>
            <p>
              The idea took shape in the Himalayas. We imagined a comfortable
              space that felt like home rather than another café built only
              around appearances — a place where people could meet, return,
              recognise familiar faces and eventually have their usual order
              remembered.
            </p>
          </>
        }
        image={founder}
        imageAlt="A figure walking through a misty coffee plantation at dawn"
        ctaLabel="Read Our Story"
        ctaTo="/our-story"
      />

      <SplitFeature
        eyebrow="Project NE"
        title="Rooted in the highlands. Shared with the world."
        body={
          <>
            <p>
              Project NE is our effort to bring greater recognition and market
              access to coffee from Northeast India. We work with estates and
              growers, sourcing coffee from the region and connecting it with
              cafés, roasters and buyers in India and beyond.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Lush green Northeast Indian highlands with layered mountains"
        reverse
        tone="muted"
        ctaLabel="Explore Project NE"
        ctaTo="/project-ne"
      />

      <EditorialProductRow
        eyebrow="Signature Beverages"
        title="Small cups. Long conversations."
        items={[
          { name: "Highland Latte", note: "A comforting coffee for a slower moment, bringing together espresso and smooth milk.", image: signatureDrink, meta: "House Signature", linkTo: "/coffee", linkLabel: "Explore the Menu" },
          { name: "Bold Brew", note: "Slow-steeped for 36 hours, our cold brew is smooth, bold and deeply satisfying — appreciated by coffee connoisseurs, enthusiasts, professionals and visiting delegates.", image: pourOver, meta: "Cold Brew · 36 Hours", linkTo: "/brew-bar", linkLabel: "Explore the Brew Bar" },
          { name: "Sienna Cappuccino", note: "A comforting cappuccino with a beautiful balance of rich espresso and velvety milk. Familiar, soulful and made for moments worth slowing down.", image: realLatteSmiley, meta: "Cappuccino", linkTo: "/coffee", linkLabel: "Explore the Menu" },
        ]}
      />

      <WorldMap />

      <PillarList
        eyebrow="The Brew Bar"
        title="Five conversations with water"
        intro="Every brewing method is a different way of listening. These are the ones we serve at the counter."
        columns={5}
        flow
        pillars={[
          { label: "01", title: "V60", description: "A measured, attentive pour-over." },
          { label: "02", title: "French Press", description: "A fuller-bodied, immersive brew." },
          { label: "03", title: "AeroPress", description: "Versatile, expressive and adaptable." },
          { label: "04", title: "Cold Brew", description: "Steeped slowly for 36 hours." },
          { label: "05", title: "Vietnamese Phin Filter", description: "An unhurried brew inspired by Vietnamese coffee tradition." },
        ]}
      />

      <SplitFeature
        eyebrow="Food"
        title="Designed to complement, never compete."
        body={
          <>
            <p>
              Our food menu travels across regions and traditions, from
              Mediterranean toasts and Russian blini to Bhutanese Ema Datshi,
              Himachali Siddu, Shakshuka and comforting pasta.
            </p>
            <p>
              Thoughtfully paired with coffee, but just as enjoyable on their
              own.
            </p>
          </>
        }
        image={food}
        imageAlt="Overhead flat-lay of an artisan pastry beside a coffee cup"
        ctaLabel="See the Food"
        ctaTo="/food"
      />

      <PillarList
        eyebrow="Community & Workshops"
        title="A living room for the curious"
        intro="A space for coffee workshops, book clubs, board games, music, poetry, meetups and conversations. People arrive for coffee or an event and often find a community they return to."
        pillars={[
          { label: "Meet & Connect", title: "Meetups and conversations", description: "Biker meetups, running clubs, business networking, mental health clubs and discussion groups.", image: realBikerMeetup },
          { label: "Play & Participate", title: "Games around the table", description: "Board games, chess, gaming events and Deductions Club gatherings.", image: realGameNight },
          { label: "Create & Express", title: "Words, music and craft", description: "Book clubs, writing circles, poetry, open mics, acoustic sessions, clay and art workshops.", image: realWinterGuest },
        ]}
      />

      <MasonryGallery
        eyebrow="A Slow Look"
        title="The room, the ritual, the light."
        images={[
          { src: realInterior, alt: "The café's seating area", span: "wide" },
          { src: realLatteHeart, alt: "Latte with heart art" },
          { src: realMomos, alt: "A plated dish from the menu" },
          { src: realGuestsAtTable, alt: "Guests at a table", span: "wide" },
          { src: realIcedCoffee, alt: "Iced coffee" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
        ]}
      />

      <PullQuote
        quote="A room built at the pace of a pour. A menu that begins in the mountains and remembers where it started."
      />

      <section className="py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="eyebrow mb-6 text-center">The Ecosystem</div>
          <h2 className="mx-auto max-w-3xl text-center font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            A slow, holistic approach to coffee.
          </h2>
          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Beans", text: "Carefully selected coffee from Northeast India, chosen for origin, lot and cup character.", icon: Coffee },
              { label: "Education", text: "Coffee workshops and Brew Method of the Month tasting sessions.", icon: GraduationCap },
              { label: "Project NE", text: "Bringing recognition and market access to coffee from Northeast India.", icon: Mountain },
              { label: "B2B", text: "Northeast Indian coffee for cafés, roasters, hotels and hospitality businesses.", icon: Building2 },
              { label: "Consultancy", text: "Menu, brew bar, and training for hospitality teams.", icon: Users },
              { label: "Merchandise", text: "Quiet objects for a coffee life at home.", icon: ShoppingBag },
            ].map(({ label, text, icon: Icon }) => (
              <li
                key={label}
                className="group ease-editorial rounded-lg border border-border p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
              >
                <div className="ease-editorial mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-soft">
                  <Icon size={18} />
                </div>
                <div className="eyebrow mb-2">{label}</div>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationBlock
        eyebrow="Location"
        title="Find your moment of quiet"
        intro={
          <p>
            Come for a coffee, discover a new recipe, meet your people or simply
            spend some time somewhere comfortable.
          </p>
        }
        notes={[SITE.parking, SITE.metro]}
        tone="muted"
      />

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <div className="eyebrow mb-3">From the Journal</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
              Stories from the mountains and the cup.
            </h2>
          </div>
          <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-3">
            {JOURNAL_POSTS.slice(0, 3).map((p) => (
              <JournalCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
