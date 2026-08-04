import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type Props = {
  eyebrow?: string;
  title: string;
  body: ReactNode;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  tone?: "default" | "muted" | "ink";
  ctaLabel?: string;
  ctaTo?: string;
};

export function SplitFeature({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  reverse = false,
  tone = "default",
  ctaLabel,
  ctaTo,
}: Props) {
  const toneCls =
    tone === "muted"
      ? "bg-muted"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-background";
  return (
    <section className={`relative overflow-hidden ${toneCls} py-14 md:py-20 lg:py-24`}>
      <div
        aria-hidden
        className={`pointer-events-none absolute top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl ${
          reverse ? "-left-32" : "-right-32"
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl ${
          reverse ? "right-0" : "left-0"
        }`}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div className="relative">
            <div
              aria-hidden
              className={`absolute -bottom-4 hidden aspect-[4/5] w-full rounded-lg border-2 border-primary/25 lg:-bottom-5 lg:block lg:aspect-[5/6] lg:rounded-xl ${
                reverse ? "-left-4 lg:-left-5" : "-right-4 lg:-right-5"
              }`}
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-soft lg:aspect-[5/6] lg:rounded-xl">
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] hover:scale-[1.03]"
              />
            </div>
          </div>
          <div className="max-w-xl">
            {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
            <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
              {title}
            </h2>
            <div className="prose-editorial mt-6 space-y-4 text-base leading-relaxed opacity-90">
              {body}
            </div>
            {ctaLabel && ctaTo && (
              <div className="mt-8">
                <Link
                  to={ctaTo}
                  className="link-underline text-sm tracking-wide"
                >
                  {ctaLabel} <span aria-hidden>→</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}