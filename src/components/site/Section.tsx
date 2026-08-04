import type { ReactNode, HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  container?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "muted" | "ink";
};

export function Section({
  children,
  container = true,
  size = "md",
  tone = "default",
  className = "",
  ...rest
}: Props) {
  const pad =
    size === "sm"
      ? "py-12 md:py-16 lg:py-20"
      : size === "lg"
        ? "py-20 md:py-24 lg:py-32"
        : "py-14 md:py-20 lg:py-24";
  const toneCls =
    tone === "muted"
      ? "bg-muted text-foreground"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-background text-foreground";
  return (
    <section className={`${toneCls} ${pad} ${className}`} {...rest}>
      {container ? (
        <div className="mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}