import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { EditorialStatement } from "@/components/site/EditorialStatement";
import { SplitFeature } from "@/components/site/SplitFeature";
import { PillarList } from "@/components/site/PillarList";
import { HowItWorks } from "@/components/site/HowItWorks";
import { MasonryGallery } from "@/components/site/MasonryGallery";
import { CTABand } from "@/components/site/CTABand";

import community from "@/assets/community.jpg";
import interior from "@/assets/interior.jpg";

import realDiwali from "@/assets/interior/2.jpg";
import realBikerMeetup from "@/assets/interior/10.jpg";
import realGameNight from "@/assets/interior/16.jpg";
import realHalloweenPizza from "@/assets/interior/7.jpg";
import realWinterGuest from "@/assets/interior/28.jpg";
import realPhotoCorner from "@/assets/interior/30.jpg";
import realHalloweenCrowd from "@/assets/interior/9.jpg";
import realTeamMeeting from "@/assets/interior/15.jpg";

// Regular community activities (consolidated website copy, Dec 2026).
// Do not add dates or times here until real schedules are confirmed.
const REGULAR_ACTIVITIES = [
  "Writing clubs",
  "Mental health clubs",
  "Deductions Club meetups",
  "Biker gatherings",
  "Book reading events",
];

const ALSO_AT_ROASTIQUE = [
  "Board games",
  "Chess",
  "Gaming events",
  "Running communities",
  "Creative workshops",
];

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community & Workshops — Café Roastique" },
      { name: "description", content: "Book clubs, board games, biker meetups, writing circles, open mics and workshops — the community at Café Roastique." },
      { property: "og:title", content: "Community & Workshops — Café Roastique" },
      { property: "og:description", content: "Coffee brings people together. Meet, play, create and become a regular." },
      { property: "og:url", content: "/community" },
      { property: "og:image", content: community },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
  component: Community,
});

function Community() {
  return (
    <>
      <PageHeader
        eyebrow="Community & Workshops"
        title="Coffee Brings People Together"
        subtitle="Some come looking for good coffee. Some come to try something new. Others arrive for a book club, a game, a meetup or a conversation."
        image={community}
        imageAlt="Hands cupping a ceramic mug in a warm circle"
      />

      <EditorialStatement
        eyebrow="Welcome"
        statement={<>Somewhere between the first visit and the next, something changes.</>}
        supporting={
          <p>
            The café becomes familiar. The people become friends. And a place
            you once visited becomes a place you belong. Welcome to the
            community at Café Roastique.
          </p>
        }
      />

      <SplitFeature
        eyebrow="Philosophy"
        title="A café is a room. A community is what happens when it stays open."
        body={
          <>
            <p>
              We always wanted Roastique to be more than a place to order
              coffee. We wanted a space where people could meet without needing
              a particular reason, where different interests could find common
              ground, and where conversations could continue long after the
              cups were empty.
            </p>
            <p>
              Over time, people from different walks of life began finding
              their way here. Bikers, readers, writers, runners, entrepreneurs,
              board game enthusiasts, artists, coffee lovers and people simply
              looking for good company.
            </p>
            <p>
              Some came alone and found a group. Some came with a group and
              found a second home.
            </p>
            <p>
              Today, Roastique is not just a café where communities meet. It is
              a place that has grown with them.
            </p>
          </>
        }
        image={realHalloweenCrowd}
        imageAlt="A full room of guests at the café"
        tone="muted"
      />

      <PillarList
        eyebrow="What happens here"
        title="Workshops. Open Mic. Events."
        outro="And sometimes, it is simply a celebration with friends, a long conversation or a table full of people who didn't know each other before that day."
        pillars={[
          { label: "Meet & Connect", title: "Shared interests, shared tables", description: "From biker meetups and running clubs to business networking, mental health clubs and discussion groups, we make room for people to connect over shared interests and experiences.", image: realBikerMeetup },
          { label: "Play & Participate", title: "Friendly competition", description: "Board games, chess, gaming events and Deductions Club gatherings bring people together through friendly competition, teamwork and a little curiosity.", image: realGameNight },
          { label: "Create & Express", title: "Share what you create", description: "Book clubs, writing circles, poetry, open mics, music, acoustic sessions, clay workshops and art workshops give people a space to share what they create and discover what others bring.", image: realTeamMeeting },
        ]}
      />

      <section className="py-14 md:py-20 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <div className="eyebrow mb-4">Benefits</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">Why show up</h2>
          </div>
          <ul className="grid items-start gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Find your people", "Meet others who share your interests, or discover an entirely new community you didn't know you were looking for."],
              ["Try something different", "From a new board game to a writing circle, an art workshop or a conversation about mental health, there is always something to explore."],
              ["Make space for yourself", "Take a break from routines, screens and everyday responsibilities. Spend time doing something you enjoy, at your own pace."],
              ["Become a regular", "The best part is not always the event itself. It is recognising familiar faces, knowing your usual order and slowly becoming part of the place."],
            ].map(([label, text]) => (
              <li key={label} className="border-t border-border pt-5">
                <div className="eyebrow mb-2">{label}</div>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks
        eyebrow="Host something"
        title="From calendar to cup"
        intro="Getting something started at Roastique is simple. You don't need to be an established organiser or have a big event planned."
        outro="You can join an event by connecting with its host in advance or simply walking in, depending on the event and available space."
        steps={[
          { title: "Bring us your idea", description: "Tell us what you would like to organise. It could be a book club, a biker meetup, a gaming session, a workshop or something entirely different." },
          { title: "Share the details", description: "Let us know your preferred date, time and the approximate number of people attending." },
          { title: "We'll discuss the arrangement", description: "We'll connect with you to understand the event and work out the practical details together." },
          { title: "Bring people together", description: "Once the details are settled, invite your community and make the gathering happen." },
        ]}
      />

      <section className="py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="eyebrow mb-3">The Calendar</div>
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">A short, seasonal calendar.</h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Some gatherings happen every week, others once a month, and
                  some come together whenever someone has an idea worth
                  sharing.
                </p>
                <p>The calendar keeps evolving because the community itself keeps growing.</p>
              </div>
              <p className="mt-8 font-serif text-xl italic leading-snug md:text-2xl">
                Come for an event. Stay for the people.
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <div className="eyebrow mb-4 text-primary">Regular activities</div>
                <ul className="divide-y divide-border border-y border-border">
                  {REGULAR_ACTIVITIES.map((a) => (
                    <li key={a} className="py-4 font-serif text-xl leading-tight">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="eyebrow mb-4 text-primary">We also make space for</div>
                <ul className="divide-y divide-border border-y border-border">
                  {ALSO_AT_ROASTIQUE.map((a) => (
                    <li key={a} className="py-4 font-serif text-xl leading-tight">
                      {a}
                    </li>
                  ))}
                  <li className="py-4 font-serif text-xl leading-tight">Other gatherings</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TODO: feature genuine community reviews and testimonials here once
          collected. Never publish placeholder testimonials. */}
      <EditorialStatement
        eyebrow="Community voices"
        statement={<>We'd rather let the people who make Roastique what it is tell those stories.</>}
        supporting={
          <p>
            Every community has its own stories. Some begin with a casual visit,
            some with a shared interest, and others with a simple invitation to
            join a gathering.
          </p>
        }
        tone="muted"
      />

      <MasonryGallery
        eyebrow="Real Moments"
        title="Diwali. Halloween. A hundred small Fridays."
        intro={
          <>
            <p>
              The community is not made only by scheduled events. It lives in
              the celebrations, the spontaneous meetups, the games that go on
              longer than planned, the music, the conversations and all the
              ordinary moments in between.
            </p>
            <p>
              From festive gatherings and biker meetups to board games, creative
              workshops and evenings spent together, these are the moments that
              have made Roastique what it is.
            </p>
          </>
        }
        images={[
          { src: realDiwali, alt: "The team celebrating Diwali at the counter", span: "wide" },
          { src: realBikerMeetup, alt: "A biker community meetup outside the café" },
          { src: realGameNight, alt: "Guests deep in a board game night" },
          { src: realHalloweenPizza, alt: "A Halloween-themed pizza night", span: "wide" },
          { src: realWinterGuest, alt: "A guest settling in during the winter season" },
          { src: realPhotoCorner, alt: "A seasonal photo corner at the café" },
        ]}
      />

      <CTABand
        title="There is a seat waiting for you."
        body={
          <>
            <p>
              You don't need to know anyone. You don't need to belong to a
              particular group. You don't even need a reason beyond wanting to
              spend some time somewhere good.
            </p>
            <p>Come for the coffee. Come for an event. Come with an idea of your own.</p>
            <p>You might arrive as a visitor, but we hope you leave feeling at home.</p>
          </>
        }
        image={interior}
        ctas={[
          { label: "Join the Community", to: "/contact" },
          { label: "Plan Your Visit", to: "/visit" },
        ]}
      />
    </>
  );
}
