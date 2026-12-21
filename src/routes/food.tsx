import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { HowItWorks } from "@/components/site/HowItWorks";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { SplitFeature } from "@/components/site/SplitFeature";
import { PillarList } from "@/components/site/PillarList";
import { CTABand } from "@/components/site/CTABand";

import food from "@/assets/food.jpg";
import interior from "@/assets/interior.jpg";
import terroir from "@/assets/terroir.jpg";
import realMomos from "@/assets/interior/19.jpg";
import realInterior from "@/assets/interior/3.jpg";
import realGuestsAtTable from "@/assets/interior/4.jpg";
import realLatteSmiley from "@/assets/interior/5.jpg";
import realIcedCoffee from "@/assets/interior/17.jpg";
import realLatteHeartBookshelf from "@/assets/interior/20.jpg";
import realCoffeeAndPastry from "@/assets/interior/32.jpg";

export const Route = createFileRoute("/food")({
  head: () => ({
    meta: [
      { title: "Food — Café Roastique" },
      { name: "description", content: "Food from different places, brought together at one table — from Mediterranean toasts and Russian blini to Bhutanese Ema Datshi and Himachali Siddu." },
      { property: "og:title", content: "Food — Café Roastique" },
      { property: "og:description", content: "Regional recipes and global inspiration, thoughtfully paired with coffee." },
      { property: "og:url", content: "/food" },
      { property: "og:image", content: food },
    ],
    links: [{ rel: "canonical", href: "/food" }],
  }),
  component: Food,
});

function Food() {
  return (
    <>
      <PageHeader
        eyebrow="Food"
        title="Pairings for a Morning"
        subtitle="Food from different places, brought together at one table. Our menu travels from the Mediterranean to the Himalayas, with familiar comforts and regional favourites along the way."
        image={food}
        imageAlt="Overhead pastry and coffee"
      />

      <EditorialStatement
        eyebrow="Philosophy"
        statement={<>Every dish is designed to complement, never compete.</>}
        supporting={
          <>
            <p>
              We believe food deserves the same curiosity as coffee. Just as
              we've explored coffee recipes and traditions from around the
              world, our food menu brings together dishes inspired by different
              regions and cultures.
            </p>
            <p className="mt-4">
              From Mediterranean toasts and Russian blini to Shakshuka,
              Bhutanese Ema Datshi and Himachali Siddu, every dish has a story
              of its own. Some pair beautifully with a cup of coffee; others are
              reason enough to pull up a chair.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground/80">
              <span>Regional Recipes</span>
              <span aria-hidden>·</span>
              <span>Global Inspiration</span>
              <span aria-hidden>·</span>
              <span>Food with a Story</span>
            </div>
          </>
        }
      />

      <HowItWorks
        eyebrow="Pairing"
        title="A coffee-first approach"
        intro="At Roastique, we like to begin with curiosity. You might come in looking for your usual coffee and discover a dish from a place you've never visited. Or you might arrive for the food and find a new favourite in your cup."
        steps={[
          { title: "Choose the coffee", description: "Explore our coffee menu, from familiar favourites to recipes inspired by coffee traditions around the world." },
          { title: "Explore the food", description: "Find something familiar, or try a regional dish that introduces you to a different food culture." },
          { title: "Find your pairing", description: "Some combinations are made for each other. Ask our team what they would pair with your choice." },
          { title: "Make it your own", description: "There is no single right way to enjoy a meal here. Take your time, explore and find your own combination." },
        ]}
      />

      <PillarList
        eyebrow="On the Counter"
        title="Three ways to eat slowly"
        intro="Our food menu brings together different kinds of comfort. Whether you are looking for something light, a proper meal or a little sweetness at the end, there is a place to begin."
        pillars={[
          { label: "Small Plates & Snacks", title: "A little something to start with.", description: "For slow mornings, shared tables and those moments when you want something alongside your coffee. A selection of snacks, toasts and smaller plates inspired by different flavours and food traditions.", image: realMomos },
          { label: "Mains & Comfort Food", title: "Dishes with a story to tell.", description: "From regional Himalayan favourites to international comfort food, this is where the menu travels. Hearty, familiar and sometimes a little unexpected.", image: food },
          { label: "Desserts & Bakes", title: "Something sweet to stay a little longer.", description: "A sweet finish to your coffee, a treat to share or simply something you felt like having.", image: realCoffeeAndPastry },
        ]}
      />

      <PillarList
        eyebrow="Featured Dishes"
        title="A short list, kept in season."
        intro="A few dishes that tell you something about the way we approach food. Different regions, different traditions, and plenty of character on the plate."
        columns={4}
        pillars={[
          { label: "Bhutan", title: "Bhutanese Ema Datshi", description: "A beloved Bhutanese dish built around chillies and cheese. Comforting, distinctive and full of character." },
          { label: "Himachal Pradesh", title: "Himachali Siddu", description: "A traditional Himachali preparation with roots in the mountain kitchens of the region. A taste of the Himalayas, served at Roastique." },
          { label: "North Africa & Middle East", title: "Shakshuka", description: "Eggs cooked in a richly flavoured tomato-based preparation, inspired by a much-loved dish across parts of North Africa and the Middle East. Contains egg." },
          { label: "Italian-inspired", title: "Cannelloni Pasta", description: "A comforting Italian-inspired pasta dish that brings a little indulgence to the table." },
        ]}
      />

      <MasonryGallery
        eyebrow="Craft"
        title="A quiet look at the counter"
        intro={
          <p>
            A glimpse of the food, the details and the moments around the
            table. Because the experience is as much about sharing a meal as it
            is about what arrives on the plate.
          </p>
        }
        images={[
          { src: realInterior, alt: "The café's seating area", span: "wide" },
          { src: realLatteSmiley, alt: "Latte art with a smiley face" },
          { src: realIcedCoffee, alt: "Iced coffee" },
          { src: realGuestsAtTable, alt: "Guests at a table", span: "wide" },
          { src: realLatteHeartBookshelf, alt: "Latte with heart art" },
          { src: realCoffeeAndPastry, alt: "Coffee and a pastry" },
        ]}
      />

      <SplitFeature
        eyebrow="Sourcing"
        title="Local & seasonal, on purpose"
        body={
          <>
            <p>
              Our idea of good food begins with good ingredients. And good
              ingredients don't always come from the same place.
            </p>
            <p>
              We source ingredients from across India and beyond, following
              their origins and the character they bring to a dish. White
              pepper and cloves from South India, Lakadong turmeric and long
              pepper from Meghalaya, and cinnamon from Sri Lanka are just a few
              examples of the ingredients that find their way into our kitchen.
            </p>
            <p>
              For us, sourcing is not just about finding an ingredient. It is
              about understanding where it comes from, what makes it distinctive
              and how it can become part of a larger food story.
            </p>
          </>
        }
        image={terroir}
        imageAlt="Layered highlands of Northeast India"
        reverse
      />

      <SplitFeature
        eyebrow="Behind the Menu"
        title="A kitchen built to listen"
        body={
          <>
            <p>
              Our menu is shaped by the same curiosity that guides our coffee
              programme. We look beyond familiar café food and explore dishes
              that carry a sense of place.
            </p>
            <p>
              A Bhutanese preparation, a Himachali comfort food, a
              Mediterranean toast or an Italian pasta — each brings a different
              culinary tradition to the table. We bring these influences
              together while letting the character of each dish remain
              recognisable.
            </p>
            <p>
              The menu is not tied to one cuisine or one way of eating. It keeps
              room for discovery, familiar favourites and new combinations.
            </p>
            <p>And just like coffee, we want the food to give you a reason to return.</p>
          </>
        }
        image={interior}
        imageAlt="Warm café interior"
        tone="muted"
      />

      <CTABand
        eyebrow="Visit"
        title="Join us for a quiet morning ritual."
        body={
          <p>
            Come for a coffee, stay for a meal, or let the two find their way
            together. There is always something new to discover at Café
            Roastique.
          </p>
        }
        image={interior}
        ctas={[
          { label: "Plan Your Visit", to: "/visit" },
          { label: "See the Coffee Menu", to: "/coffee" },
        ]}
      />
    </>
  );
}
