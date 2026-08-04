import { Link } from "@tanstack/react-router";

export function CTABand({
  eyebrow,
  title,
  ctas,
  image,
  tone = "muted",
}: {
  eyebrow?: string;
  title: string;
  ctas: { label: string; to: string }[];
  image?: string;
  tone?: "muted" | "default" | "ink";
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
  // An image-backed band is always a bold, dark, cinematic moment — text is
  // pinned to white regardless of tone, so it stays legible over the photo.
  const imageCtaHoverCls = "hover:bg-background hover:text-foreground";
  return (
    <section
      className={`relative overflow-hidden ${image ? "text-white" : toneCls} py-20 md:py-24 lg:py-28`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/75" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        {eyebrow && (
          <div className={`eyebrow mb-5 ${image ? "text-white/70" : ""}`}>{eyebrow}</div>
        )}
        <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {ctas.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className={`ease-editorial group inline-flex items-center gap-2 rounded-full border border-current px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                image ? imageCtaHoverCls : ctaHoverCls
              }`}
            >
              {c.label} <span aria-hidden className="ease-editorial transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}