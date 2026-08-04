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
import { JournalCard } from "@/components/site/JournalCard";
import { JOURNAL_POSTS } from "@/content/journal";

import heroMountains from "@/assets/hero-mountains.jpg";
import founder from "@/assets/founder.jpg";
import terroir from "@/assets/terroir.jpg";
import signatureDrink from "@/assets/signature-drink.jpg";
import pourOver from "@/assets/pour-over.jpg";
import food from "@/assets/food.jpg";
import community from "@/assets/community.jpg";
import interior from "@/assets/interior.jpg";
import projectNe from "@/assets/project-ne.jpg";
import roast from "@/assets/roast.jpg";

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
  const latestPosts = JOURNAL_POSTS.slice(0, 3);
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
            Every morning begins the same way: a slow pour, a careful pause, a
            room that smells faintly of the highlands. We built Café Roastique
            to move at the pace of that ritual — and to invite you to move with
            us.
          </p>
        }
      />

      <SplitFeature
        eyebrow="Our Story"
        title="A journey that began on a mountain path"
        body={
          <>
            <p>
              Café Roastique was born from a single, quiet conviction: that the
              coffee grown in the mountains of Northeast India deserved to be
              met with the same reverence given to the great origins of the
              world.
            </p>
            <p>
              What began as a series of trips into the highlands has become a
              brand shaped by the land, the growers, and the long, unhurried
              conversations in between.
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
              Northeast India is one of the most quietly extraordinary coffee
              terroirs in the world. High altitudes, native shade trees, and a
              monsoon that arrives on its own schedule.
            </p>
            <p>
              Project NE is our long-form commitment to the region — a working
              practice built around direct relationships, cultural respect, and
              coffees that carry the character of their origin without apology.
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
        intro="A short menu of house drinks, built around clarity, texture, and the character of the season's coffee."
        items={[
          { name: "Highland Latte", note: "Warm milk, native shade, a finish of dark chocolate.", image: signatureDrink, meta: "House Signature", linkTo: "/food", linkLabel: "Explore the Menu" },
          { name: "Monsoon Pour", note: "A clean, floral pour-over from a small Northeast microlot.", image: pourOver, meta: "Pour-Over", linkTo: "/coffee", linkLabel: "Explore the Menu" },
          { name: "Ember Espresso", note: "A restrained double shot — stone fruit, cocoa, quiet finish.", image: roast, meta: "Espresso", linkTo: "/coffee", linkLabel: "Explore the Menu" },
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
          { label: "01", title: "V60", description: "Clarity and lift. The pour-over that rewards attention." },
          { label: "02", title: "Chemex", description: "A cleaner cup — long, quiet, and unhurried." },
          { label: "03", title: "French Press", description: "Full-bodied and honest. A cup that stays." },
          { label: "04", title: "AeroPress", description: "Precise, portable, playful. Small ritual, big range." },
          { label: "05", title: "Siphon", description: "Theatre in glass. A slow, elegant extraction." },
        ]}
      />

      <SplitFeature
        eyebrow="Food"
        title="Designed to complement, never compete."
        body={
          <>
            <p>
              A quiet menu of pastries and small plates, built around seasonal
              ingredients and the flavour of the coffee served alongside them.
            </p>
            <p>
              Nothing here shouts. Everything here listens.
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
        intro="A space to learn, to listen, and to spend a slow afternoon in good company."
        pillars={[
          { label: "Workshops", title: "Learn at the counter", description: "Cuppings, brew classes, and origin sessions for the curious palate.", image: community },
          { label: "Open Mic", title: "A stage for the quiet ones", description: "Acoustic sets, poetry, and unrushed evenings in warm light.", image: interior },
          { label: "Events", title: "Seasonal gatherings", description: "Harvest suppers, producer meet-and-greets, and small cultural evenings.", image: projectNe },
        ]}
      />

      <MasonryGallery
        eyebrow="A Slow Look"
        title="The room, the ritual, the light."
        images={[
          { src: heroMountains, alt: "Highland landscape", span: "wide" },
          { src: pourOver, alt: "Pour-over close-up" },
          { src: signatureDrink, alt: "Overhead latte" },
          { src: interior, alt: "Café interior" },
          { src: roast, alt: "Roasted beans" },
          { src: food, alt: "Pastry and coffee", span: "wide" },
        ]}
      />

      <PullQuote
        quote="A room built at the pace of a pour. A menu that begins in the mountains and remembers where it started."
        attribution="Placeholder — editorial pull quote"
      />

      <section className="py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="eyebrow mb-6 text-center">The Ecosystem</div>
          <h2 className="mx-auto max-w-3xl text-center font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            A slow, holistic approach to coffee.
          </h2>
          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Beans", text: "Small-batch, precision-roasted, honest to origin.", icon: Coffee },
              { label: "Education", text: "Cuppings, classes, and the long conversation of learning to taste.", icon: GraduationCap },
              { label: "Project NE", text: "A long commitment to the coffee terrains of Northeast India.", icon: Mountain },
              { label: "B2B", text: "Wholesale coffee for cafés and hotels that value clarity.", icon: Building2 },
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

      <section className="py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow mb-3">From the Journal</div>
              <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
                Stories from the mountains and the cup.
              </h2>
            </div>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {latestPosts.map((p) => (
              <JournalCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
