import type { ReactNode } from "react";

export function EditorialStatement({
  eyebrow,
  statement,
  supporting,
  tone = "default",
}: {
  eyebrow?: string;
  statement: ReactNode;
  supporting?: ReactNode;
  tone?: "default" | "muted" | "ink";
}) {
  const toneCls =
    tone === "muted"
      ? "bg-muted"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-background";
  return (
    <section className={`bg-dot-grid ${toneCls} py-16 md:py-20 lg:py-28`}>
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
        <p className="font-serif text-3xl leading-[1.2] tracking-tight md:text-4xl lg:text-5xl">
          {statement}
        </p>
        {supporting && (
          <div className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-80">
            {supporting}
          </div>
        )}
      </div>
    </section>
  );
}