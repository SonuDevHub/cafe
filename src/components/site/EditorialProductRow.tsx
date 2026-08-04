import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export type EditorialItem = {
  name: string;
  note: string;
  image: string;
  imageAlt?: string;
  meta?: string;
  linkTo?: string;
  linkLabel?: string;
};

export function EditorialProductRow({
  eyebrow,
  title,
  intro,
  items,
  columns = 3,
}: {
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
  items: EditorialItem[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";
  // Balance rule: when a 3-column layout ends with a lone tablet card,
  // let the last card span both tablet columns so nothing sits isolated.
  const balanceOddTablet =
    columns === 3 &&
    items.length % 2 === 1 &&
    "sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1";
  // Same idea for a 4-column layout: a lone tablet card spans both tablet
  // columns, and a lone desktop card spans and centers across the middle two.
  const balanceOddQuad =
    columns === 4 &&
    [
      items.length % 2 === 1 && "sm:[&>*:last-child]:col-span-2",
      items.length % 4 === 1 && "lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-start-2",
    ]
      .filter(Boolean)
      .join(" ");
  return (
    <section className="bg-dot-grid py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {(eyebrow || title || intro) && (
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
              {title && (
                <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
                  {title}
                </h2>
              )}
            </div>
            {intro && (
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                {intro}
              </p>
            )}
          </div>
        )}
        <div className={`grid items-start gap-x-8 gap-y-12 ${grid} ${balanceOddTablet || ""} ${balanceOddQuad || ""}`}>
          {items.map((it) => {
            return (
            <article key={it.name} className="group flex h-full flex-col">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted shadow-soft lg:rounded-xl">
                <img
                  src={it.image}
                  alt={it.imageAlt ?? it.name}
                  loading="lazy"
                  className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex flex-1 flex-col">
                {it.meta && <div className="eyebrow mb-2">{it.meta}</div>}
                <h3 className="font-serif text-2xl leading-tight">{it.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {it.note}
                </p>
                {it.linkTo && (
                  <Link
                    to={it.linkTo}
                    className="link-underline mt-auto self-start pt-5 text-xs tracking-[0.2em] uppercase text-foreground/80"
                  >
                    {it.linkLabel ?? "Learn More"} →
                  </Link>
                )}
              </div>
            </article>
          );
          })}
        </div>
      </div>
    </section>
  );
}