import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: EyebrowProps) {
  const colorClass = tone === "light" ? "text-ink-subtle" : "text-silver";
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.14em] ${colorClass} ${className}`}
    >
      {children}
    </p>
  );
}
