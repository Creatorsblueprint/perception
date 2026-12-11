import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.14em] text-silver ${className}`}
    >
      {children}
    </p>
  );
}
