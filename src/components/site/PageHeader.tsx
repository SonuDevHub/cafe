import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

export function PageHeader({ eyebrow, title, subtitle, image, imageAlt, children }: Props) {
  if (image) {
    return (
      <section className="relative min-h-[72svh] w-full overflow-hidden lg:min-h-[64svh]">
        <img
          src={image}
          alt={imageAlt ?? ""}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        <div className="relative z-10 mx-auto flex min-h-[72svh] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center lg:min-h-[64svh] lg:py-20 lg:px-10">
          {eyebrow && (
            <div className="mb-5 text-[0.72rem] uppercase tracking-[0.22em] text-white/85">
              {eyebrow}
            </div>
          )}
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base text-white/85 md:text-lg">{subtitle}</p>
          )}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="pt-28 pb-14 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
        <h1 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}