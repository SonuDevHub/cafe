export function HowItWorks({
  eyebrow,
  title,
  intro,
  steps,
  outro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  steps: { title: string; description: string }[];
  /** Optional closing note rendered under the steps. */
  outro?: string;
}) {
  return (
    <section className="py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
          <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            {title}
          </h2>
          {intro && (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          )}
        </div>
        <ol
          className={`grid items-start gap-x-8 gap-y-10 md:grid-cols-2 ${
            steps.length === 5 ? "lg:grid-cols-3 xl:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-border pt-6">
              <div className="font-serif text-4xl text-primary">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-serif text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
        {outro && (
          <p className="mx-auto mt-14 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
            {outro}
          </p>
        )}
      </div>
    </section>
  );
}