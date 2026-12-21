import type { ReactNode } from "react";

export type Pillar = {
  label: string;
  title: string;
  description: string;
  icon?: ReactNode;
  image?: string;
};

export function PillarList({
  eyebrow,
  title,
  intro,
  pillars,
  columns = 3,
  flow = false,
  outro,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  pillars: Pillar[];
  columns?: 2 | 3 | 4 | 5;
  /** Renders labels as a connected, numbered timeline instead of plain eyebrow text — for sequential/step-like pillars. */
  flow?: boolean;
  /** Optional closing line rendered under the grid. */
  outro?: string;
}) {
  const grid =
    columns === 5
      ? "sm:grid-cols-2 lg:grid-cols-5"
      : columns === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : columns === 2
          ? "sm:grid-cols-2"
          : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className="py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {(eyebrow || title || intro) && (
          <div className="mx-auto mb-12 max-w-3xl text-center">
            {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
            {title && (
              <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {intro}
              </p>
            )}
          </div>
        )}
        <div className="relative">
          {flow && (
            <div
              aria-hidden
              className="absolute inset-x-0 top-[13px] hidden h-px bg-border sm:block"
            />
          )}
          <div
            className={`grid items-start gap-x-8 gap-y-12 ${grid} ${
              columns === 3 && pillars.length % 2 === 1
                ? "sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1"
                : ""
            }`}
          >
            {pillars.map((p) => (
              <article key={p.title} className="group flex h-full flex-col">
                {p.image ? (
                  <div className="mb-5 aspect-[4/5] overflow-hidden rounded-lg shadow-soft lg:rounded-xl">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] group-hover:scale-[1.03]"
                    />
                  </div>
                ) : p.icon ? (
                  <div className="mb-5 text-primary">{p.icon}</div>
                ) : null}
                {flow ? (
                  <div
                    className="ease-editorial relative z-10 mb-5 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-border bg-background text-[11px] font-bold text-muted-foreground transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-soft"
                  >
                    {p.label}
                  </div>
                ) : (
                  <div className="eyebrow mb-2">{p.label}</div>
                )}
                <h3 className="font-serif text-xl md:text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-[1.75] text-muted-foreground">
                  {p.description}
                </p>
              </article>
            ))}
          </div>
        </div>
        {outro && (
          <p className="mx-auto mt-14 max-w-2xl text-center font-serif text-lg italic leading-relaxed text-muted-foreground md:text-xl">
            {outro}
          </p>
        )}
      </div>
    </section>
  );
}