import { useState } from "react";
import { WORLD_COUNTRY_PATHS, WORLD_MAP_VIEWBOX } from "@/content/worldMapPaths";

type Place = {
  code: string;
  name: string;
  x: number;
  y: number;
  story: string;
  label?: "top" | "bottom";
  nudgeX?: number;
};

const PLACES: Place[] = [
  {
    code: "IN",
    name: "Northeast India",
    x: 1495,
    y: 305,
    label: "top",
    nudgeX: -20,
    story:
      "Home. The highlands of Nagaland, Meghalaya and Arunachal Pradesh are where our coffee comes from, and where Project NE began. Closer to the counter, Kashmiri Kahwa inspires our Kahwa Coffee.",
  },
  {
    code: "VN",
    name: "Vietnam",
    x: 1580,
    y: 368,
    label: "bottom",
    story:
      "The Vietnamese tradition of pairing coffee with a rich, creamy egg preparation inspires our Vietnamese Egg Latte, and the phin filter brings its slow drip to our Brew Bar.",
  },
  {
    code: "SN",
    name: "Senegal",
    x: 897,
    y: 375,
    label: "bottom",
    story:
      "Senegalese spiced coffee is the inspiration behind our Café Touba, a coffee interpretation built around warmth and spice.",
  },
  {
    code: "MX",
    name: "Mexico",
    x: 440,
    y: 365,
    label: "top",
    story:
      "Café de olla, coffee brewed with cinnamon, is a reminder that coffee and spice have long travelled together across cultures.",
  },
  {
    code: "ES",
    name: "Spain",
    x: 968,
    y: 245,
    label: "top",
    story: "The Spanish Bombón, a rich meeting of espresso and condensed milk, brings its balance of intensity and sweetness to our menu.",
  },
];

export function WorldMap() {
  const [active, setActive] = useState<Place>(PLACES[0]);

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="eyebrow mb-4">A Map of Our Curiosity</div>
          <h2 className="font-serif text-3xl leading-tight md:text-4xl lg:text-5xl">
            Coffee Around the World
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Coffee has travelled through cultures and across borders, taking on different identities along the way. Explore the places and traditions that inspire the recipes we bring to our counter.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border/60 bg-muted shadow-soft sm:aspect-[16/9]">
              <svg viewBox={WORLD_MAP_VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden>
                <g className="fill-accent/60">
                  {Object.entries(WORLD_COUNTRY_PATHS).map(([code, d]) => (
                    <path key={code} d={d} />
                  ))}
                </g>

                {/* travel lines from home (India) to each place */}
                <g className="stroke-primary/35" strokeWidth="1.5" strokeDasharray="1 6" fill="none">
                  {PLACES.filter((p) => p.code !== "IN").map((p) => (
                    <path
                      key={p.code}
                      d={`M${PLACES[0].x},${PLACES[0].y} Q${(PLACES[0].x + p.x) / 2},${
                        Math.min(PLACES[0].y, p.y) - 70
                      } ${p.x},${p.y}`}
                    />
                  ))}
                </g>
              </svg>

              {PLACES.map((p) => {
                const isActive = active.code === p.code;
                const labelTop = p.label !== "bottom";
                return (
                  <button
                    key={p.code}
                    type="button"
                    aria-label={p.name}
                    aria-pressed={isActive}
                    onClick={() => setActive(p)}
                    onMouseEnter={() => setActive(p)}
                    onFocus={() => setActive(p)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-manipulation"
                    style={{
                      left: `${(p.x / 2019) * 100}%`,
                      top: `${(p.y / 865) * 100}%`,
                    }}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span
                        className={`ease-editorial absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50 transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                      <span
                        className={`ease-editorial relative inline-flex rounded-full border-2 border-background shadow-soft transition-all duration-300 ${
                          isActive
                            ? "h-3.5 w-3.5 bg-primary"
                            : "h-2.5 w-2.5 bg-primary/70 group-hover:h-3.5 group-hover:w-3.5 group-hover:bg-primary"
                        }`}
                      />
                    </span>
                    <span
                      className={`ease-editorial pointer-events-none absolute left-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase shadow-soft backdrop-blur-md transition-all duration-300 ${
                        labelTop ? "bottom-full mb-2.5" : "top-full mt-2.5"
                      } ${isActive ? "inline-flex" : "hidden sm:inline-flex"} ${
                        isActive
                          ? "-translate-x-1/2 border-primary/60 bg-primary text-primary-foreground"
                          : "-translate-x-1/2 border-border/60 bg-background/85 text-foreground/80 group-hover:border-primary/50 group-hover:text-primary"
                      }`}
                      style={p.nudgeX ? { transform: `translateX(calc(-50% + ${p.nudgeX}px))` } : undefined}
                    >
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-2">
            <article key={active.code} className="animate-editorial-rise">
              <div className="eyebrow mb-3">{active.code}</div>
              <h3 className="font-serif text-2xl md:text-3xl">{active.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{active.story}</p>
            </article>
            <div className="mt-8 flex flex-wrap gap-2">
              {PLACES.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => setActive(p)}
                  className={`ease-editorial rounded-full border px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 ${
                    active.code === p.code
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
