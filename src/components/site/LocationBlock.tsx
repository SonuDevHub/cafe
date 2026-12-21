import type { ReactNode } from "react";
import { SITE } from "@/content/site";
import { MapPin, Clock, MessageCircle, ArrowUpRight, Phone } from "lucide-react";

export function LocationBlock({
  eyebrow = "Visit",
  title = "Find your moment of quiet",
  intro,
  notes,
  tone = "default",
}: {
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  /** Extra practical lines (parking, metro, walk-ins) shown under the hours. */
  notes?: string[];
  tone?: "default" | "muted" | "ink";
}) {
  const toneCls =
    tone === "muted"
      ? "bg-muted"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-background";
  // currentColor can't drive both the fill and the text on the same hover
  // state (the fill would resolve to the new text color, not the old one),
  // so the hover pair is pinned to explicit, tone-aware tokens instead.
  const ctaHoverCls =
    tone === "ink" ? "hover:bg-background hover:text-foreground" : "hover:bg-foreground hover:text-background";
  return (
    <section className={`${toneCls} py-16 md:py-20 lg:py-24`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="eyebrow mb-4">{eyebrow}</div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
              {title}
            </h2>
            {intro && (
              <div className="mt-5 max-w-xl text-base leading-relaxed opacity-80">{intro}</div>
            )}

            <dl className="mt-10 space-y-8 text-sm">
              <div className="flex gap-4">
                <MapPin size={18} className="mt-1 shrink-0 opacity-60" />
                <div>
                  <dt className="eyebrow mb-1">Address</dt>
                  <dd className="whitespace-pre-line leading-relaxed opacity-90">
                    {SITE.address}
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock size={18} className="mt-1 shrink-0 opacity-60" />
                <div>
                  <dt className="eyebrow mb-1">Hours</dt>
                  <dd className="space-y-1 opacity-90">
                    {SITE.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-8">
                        <span>{h.day}</span>
                        <span className="tabular-nums">{h.time}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={18} className="mt-1 shrink-0 opacity-60" />
                <div>
                  <dt className="eyebrow mb-1">Call or WhatsApp</dt>
                  <dd className="opacity-90">
                    <a href={SITE.phoneHref} className="tabular-nums transition-opacity hover:opacity-70">
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {notes && notes.length > 0 && (
              <ul className="mt-8 space-y-2 border-t border-border/60 pt-6 text-sm leading-relaxed opacity-90">
                {notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={SITE.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={`ease-editorial inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${ctaHoverCls}`}
              >
                Get Directions <ArrowUpRight size={16} />
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={`ease-editorial inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${ctaHoverCls}`}
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                className={`ease-editorial inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${ctaHoverCls}`}
              >
                <Phone size={16} /> Call
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border/60 bg-muted shadow-soft lg:aspect-auto lg:h-full">
            <iframe
              src={SITE.mapEmbedSrc}
              title={`${SITE.name} — location map`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full grayscale-[15%] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}