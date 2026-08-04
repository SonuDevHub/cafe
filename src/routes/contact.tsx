import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { LocationBlock } from "@/components/site/LocationBlock";

import signatureDrink from "@/assets/signature-drink.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Partnerships — Café Roastique" },
      { name: "description", content: "General enquiries, wholesale, consultancy, and partnership opportunities with Café Roastique." },
      { property: "og:title", content: "Contact & Partnerships — Café Roastique" },
      { property: "og:description", content: "Get in touch, or apply for a wholesale or consultancy partnership." },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: signatureDrink },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const ENQUIRY_TYPES = [
  "General",
  "Wholesale",
  "B2B Consultancy",
  "Workshops & Events",
  "Corporate Gifting",
  "Private Bookings",
  "Media & Press",
  "Careers",
] as const;
type EnquiryType = (typeof ENQUIRY_TYPES)[number];

function Contact() {
  const [type, setType] = useState<EnquiryType>("General");
  return (
    <>
      <PageHeader
        eyebrow="Contact & Partnerships"
        title="Conversations Begin with Curiosity"
        subtitle="We welcome messages that begin with a shared love for good coffee."
        image={signatureDrink}
        imageAlt="Coffee being poured into a ceramic cup"
      />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="eyebrow mb-4">Get in Touch</div>
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">One form, many conversations.</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Tell us what you'd like to talk about. The form adapts to your enquiry — no unnecessary questions.
          </p>

          <div className="mt-12">
            <div className="eyebrow mb-3">Enquiry type</div>
            <div className="flex flex-wrap gap-2">
              {ENQUIRY_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`ease-editorial rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    type === t
                      ? "border-foreground bg-foreground text-background shadow-soft"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="mt-12 grid gap-8">
            <TextField label="Your name" name="name" required />
            <TextField label="Email" name="email" type="email" required />
            <TextField label="Phone (optional)" name="phone" type="tel" />

            {(type === "Wholesale" ||
              type === "B2B Consultancy" ||
              type === "Corporate Gifting" ||
              type === "Media & Press") && (
              <TextField
                label={type === "Media & Press" ? "Publication / Outlet" : "Company"}
                name="company"
                required
              />
            )}

            {type === "Wholesale" && (
              <TextField label="Estimated monthly volume (kg)" name="volume" type="number" />
            )}

            {type === "Workshops & Events" && (
              <>
                <TextField label="Preferred workshop or event" name="workshop" />
                <TextField label="Approximate group size" name="size" type="number" />
              </>
            )}

            {type === "Private Bookings" && (
              <>
                <TextField label="Date of event" name="date" type="date" />
                <TextField label="Guest count" name="guests" type="number" />
              </>
            )}

            {type === "Careers" && <TextField label="Role or area of interest" name="role" />}

            <TextField
              label={
                type === "General"
                  ? "Message"
                  : type === "Careers"
                    ? "A short note about you"
                    : "Tell us about your vision"
              }
              name="message"
              required
              multiline
            />

            <button
              type="submit"
              className="ease-editorial group inline-flex w-fit items-center gap-2 rounded-full border border-foreground px-7 py-3 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background hover:shadow-soft"
            >
              Send Your Message <span aria-hidden className="ease-editorial transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </button>
          </form>
        </div>
      </section>

      <LocationBlock />

      <section className="py-16 md:py-20 bg-secondary">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-10">
          <div className="eyebrow mb-4">Stay Connected</div>
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Occasional stories, brew guides, and event invitations.
          </h2>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-10 flex max-w-md gap-3"
          >
            <label htmlFor="nl-email" className="sr-only">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="Your email"
              className="flex-1 border-b border-border bg-transparent py-3 text-base focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="ease-editorial rounded-full border border-foreground px-6 py-3 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background hover:shadow-soft"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function TextField({
  label,
  name,
  type = "text",
  required,
  multiline,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const cls =
    "w-full border-b border-border bg-transparent py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none";
  return (
    <div>
      <label htmlFor={name} className="eyebrow mb-2 block">
        {label}
      </label>
      {multiline ? (
        <textarea id={name} name={name} required={required} rows={4} className={cls} />
      ) : (
        <input id={name} name={name} type={type} required={required} className={cls} />
      )}
    </div>
  );
}