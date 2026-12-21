import type { ReactNode } from "react";

type Image = { src: string; alt: string; span?: "tall" | "wide" | "square" };

export function MasonryGallery({
  eyebrow,
  title,
  intro,
  images,
}: {
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  images: Image[];
}) {
  return (
    <section className="py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
            {title && (
              <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {intro && (
              <div className="mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground">
                {intro}
              </div>
            )}
          </div>
        )}
        {/* Repeating rhythm: one big frame + two small ones per group of 3 —
            exactly 4 grid units (2+1+1), so every row is always completely
            filled, on any screen. The big frame sits at the START of even
            groups and the END of odd groups, so the sequence reads
            differently row to row instead of repeating identically.
            Whichever edge it's NOT on for a given group is the one that can
            be left short by an incomplete trailing group — that case is
            patched below so nothing is ever stranded with a gap beside it. */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => {
            const group = Math.floor(i / 3);
            const pos = i % 3;
            const bigFirst = group % 2 === 0;
            const isBig = bigFirst ? pos === 0 : pos === 2;

            // An incomplete trailing group can strand its last tile alone in
            // a row: a lone 1-image group where the big slot was the end
            // (never reached), or a 2-image group ending in a small tile
            // right after a lone big one. Force that last tile to fill the
            // row on mobile only; from md: up it returns to its normal size.
            const groupSize = Math.min(3, images.length - group * 3);
            const isLastItem = i === images.length - 1;
            const isStranded =
              isLastItem &&
              !isBig &&
              ((groupSize === 1) || (groupSize === 2 && bigFirst));

            const span = isStranded
              ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square"
              : isBig
                ? "col-span-2 aspect-[2/1]"
                : "aspect-square";
            return (
              <div key={i} className={`overflow-hidden rounded-md shadow-soft md:rounded-lg ${span}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover ease-editorial transition-transform duration-[900ms] hover:scale-[1.04]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}