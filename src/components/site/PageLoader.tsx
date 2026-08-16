import { useEffect, useState } from "react";

const MIN_VISIBLE_MS = 700;
const FAILSAFE_MS = 4000;

// Coffee cup icon, split into a static cup and two independent steam wisps so
// only the steam animates — the cup stays put while the steam drifts and fades.
const CUP_PATH =
  "M15.719 24.625h5.688c0.344 0 0.469 0.25 0.25 0.531 0 0-2.219 2.844-5.281 2.844h-10.969s-5.281-2.844-5.281-2.844c-0.219-0.281-0.125-0.531 0.219-0.531h5.625c-0.781-0.406-1.938-2.188-1.938-4.406v-4.688h13.688v0.375c0.438-0.375 0.969-0.563 1.531-0.563 0.781 0 2.25 0.813 2.25 2.219 0 2.031-1.344 2.781-2.125 3.313 0 0-1.469 1.156-2.5 2.5-0.344 0.594-0.75 1.063-1.156 1.25zM19.25 16.188c-0.5 0-1.125 0.219-1.531 1.219v2.594c0 0.344-0.031 0.75-0.094 1.094 0.688-0.688 1.5-1.156 1.5-1.156 0.5-0.344 1.5-1 1.5-2.281 0.031-0.906-0.813-1.469-1.375-1.469zM6.406 16.563h-0.875v1.281h0.875v-1.281zM6.406 18.594h-0.875v2.094s0.25 2.813 2.031 3.656c-1.094-1.281-1.156-2.75-1.156-3.656v-2.094z";
const STEAM_PATH_LEFT =
  "M12.406 14.75c-0.094-2.094-0.219-3.219-1.469-4.594-1.594-1.781-2.188-3.5-0.875-6.156 0.344 1.781 0.469 3.375 1.719 4.344s2.281 3.594 0.625 6.406z";
const STEAM_PATH_RIGHT =
  "M10.063 14.75c-0.063-1.125-0.125-1.688-0.813-2.469-0.844-0.938-1.188-1.844-0.469-3.281 0.188 0.969 0.219 1.813 0.906 2.313s1.281 1.938 0.375 3.438z";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const mountedAt = Date.now();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      const elapsed = Date.now() - mountedAt;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      window.setTimeout(() => {
        setFading(true);
        window.setTimeout(() => setVisible(false), 500);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish);
    }
    const failsafe = window.setTimeout(finish, FAILSAFE_MS);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(failsafe);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      // Positioning/background are inlined (not left to the Tailwind stylesheet)
      // so the overlay covers the screen the instant the server-rendered HTML
      // paints, even before the CSS file has finished loading — otherwise the
      // real page flashes unstyled-but-visible first and the loader "arrives late".
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        backgroundColor: "oklch(0.972 0.012 85)",
      }}
      className={`ease-editorial transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="sr-only">Loading Café Roastique…</span>
      <svg viewBox="-5 0 32 32" className="h-14 w-14" aria-hidden>
        <path d={STEAM_PATH_LEFT} className="fill-primary animate-steam-rise" style={{ animationDelay: "0ms" }} />
        <path
          d={STEAM_PATH_RIGHT}
          className="fill-primary animate-steam-rise"
          style={{ animationDelay: "700ms" }}
        />
        <path d={CUP_PATH} className="fill-foreground" />
      </svg>
      <div className="eyebrow">Brewing your visit</div>
    </div>
  );
}
