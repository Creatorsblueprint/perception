"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  showTopSheen?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  showTopSheen = true,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords(null)}
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      {showTopSheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 hairline-sheen opacity-65 group-hover/spotlight:opacity-100 transition-opacity duration-300"
        />
      )}

      {!reduceMotion && coords && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(197, 160, 89, 0.13), rgba(240, 242, 246, 0.04) 40%, transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
