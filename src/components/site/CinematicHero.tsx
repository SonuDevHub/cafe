import type { ReactNode } from "react";

type Props = {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  height?: "full" | "tall" | "narrow";
  overlay?: "soft" | "medium" | "strong" | "none";
  align?: "center" | "left" | "bottom";
  children?: ReactNode;
  priority?: boolean;
};

export function CinematicHero({
  image,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  height = "full",
  overlay = "medium",
  align = "center",
  children,
  priority = false,
}: Props) {
  const h =
    height === "full"
      ? "min-h-[85svh] sm:min-h-[100svh]"
      : height === "tall"
        ? "min-h-[62svh] sm:min-h-[72svh]"
        : "min-h-[46svh] sm:min-h-[52svh]";
  const ov =
    overlay === "none"
      ? ""
      : overlay === "soft"
        ? "bg-gradient-to-b from-black/20 via-black/10 to-black/40"
        : overlay === "strong"
          ? "bg-black/55"
          : "bg-gradient-to-b from-black/30 via-black/20 to-black/60";
  const alignCls =
    align === "left"
      ? "items-end justify-start text-left"
      : align === "bottom"
        ? "items-end justify-center text-center"
        : "items-center justify-center text-center";
  return (
    <section className={`relative flex ${h} w-full overflow-hidden ${alignCls}`}>
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <div className={`absolute inset-0 ${ov}`} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      <div className="relative z-10 w-full max-w-4xl px-6 pb-24 pt-32 lg:px-12 animate-editorial-rise">
        {eyebrow && (
          <div className="mb-6 text-[0.72rem] uppercase tracking-[0.22em] text-white/85">
            {eyebrow}
          </div>
        )}
        <h1 className="font-serif text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/85 md:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}