import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const NAV = [
  { to: "/our-story", label: "Our Story" },
  { to: "/coffee", label: "Coffee" },
  { to: "/brew-bar", label: "Brew Bar" },
  { to: "/food", label: "Food" },
  { to: "/community", label: "Community" },
  { to: "/project-ne", label: "Project NE" },
  { to: "/visit", label: "Visit" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 lg:top-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-border/50 bg-background/40 px-5 shadow-float backdrop-blur-md backdrop-saturate-150 lg:h-16 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="Café Roastique" className="h-9 w-9 object-contain lg:h-10 lg:w-10" />
          <span className="font-serif text-base font-semibold tracking-tight text-foreground lg:text-lg">
            Café Roastique
          </span>
        </Link>
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[13px] font-bold tracking-wide text-foreground/90">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="ease-editorial transition-colors duration-300 hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-1 rounded-full p-2 text-foreground ease-editorial transition-colors hover:bg-foreground/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl border border-border/50 bg-background/60 shadow-float backdrop-blur-md backdrop-saturate-150 lg:hidden animate-editorial-rise">
          <ul className="flex flex-col px-6 py-4">
            {NAV.map((item) => (
              <li key={item.to} className="border-b border-border/30 last:border-b-0">
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-xl font-bold text-foreground ease-editorial transition-colors hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
