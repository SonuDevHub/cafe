import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { SITE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-serif text-3xl leading-tight text-foreground">
              Café Roastique
            </div>
            <div className="eyebrow mt-2">{SITE.brandLine}</div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              The Perfect Fusion of Mountains &amp; Coffee. A quiet retreat for
              specialty coffee, sensory craft, and stories from the highlands of
              Northeast India.
            </p>
            <form
              className="mt-8 flex max-w-sm gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Your email"
                className="flex-1 border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="ease-editorial inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2 text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background hover:shadow-soft"
              >
                Subscribe <span aria-hidden>→</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-3">
            <div className="eyebrow">Explore</div>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              {[
                ["/our-story", "Our Story"],
                ["/coffee", "Coffee"],
                ["/brew-bar", "Brew Bar"],
                ["/food", "Food"],
                ["/community", "Community"],
                ["/project-ne", "Project NE"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="eyebrow">Visit</div>
            <address className="mt-4 not-italic text-sm leading-relaxed text-foreground/80">
              {SITE.address.split("\n").map((line: string) => (
                <div key={line}>{line}</div>
              ))}
            </address>
            <div className="mt-4 text-sm text-foreground/80">
              {SITE.hoursShort}
            </div>
            <div className="mt-1 text-sm text-foreground/80">{SITE.parking}</div>
            <a
              href={SITE.phoneHref}
              className="mt-4 inline-block text-sm tabular-nums text-foreground/80 transition-colors hover:text-primary"
            >
              {SITE.phone}
            </a>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${SITE.instagramHandle}`}
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Instagram size={16} /> {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
          <div>
            © {new Date().getFullYear()} Café Roastique · {SITE.brandLine} · Sector 104, Noida. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-primary transition-colors">
              Partnerships
            </Link>
            <Link to="/visit" className="hover:text-primary transition-colors">
              Private Events
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}