export function PullQuote({
  quote,
  attribution,
  context,
  tone = "muted",
}: {
  quote: string;
  attribution?: string;
  context?: string;
  tone?: "muted" | "default" | "ink";
}) {
  const toneCls =
    tone === "muted"
      ? "bg-muted"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-background";
  return (
    <section className={`${toneCls} py-16 md:py-20 lg:py-24`}>
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div aria-hidden className="font-serif text-6xl leading-none opacity-25">
          &ldquo;
        </div>
        <blockquote className="mt-4 font-serif text-2xl leading-snug italic md:text-3xl lg:text-4xl">
          {quote}
        </blockquote>
        {(attribution || context) && (
          <figcaption className="mt-8 text-sm tracking-wide uppercase opacity-75">
            {attribution}
            {attribution && context ? " · " : ""}
            {context}
          </figcaption>
        )}
      </div>
    </section>
  );
}