"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface MaskedHeadingProps {
  lines: ReactNode[];
  as?: "h1" | "h2" | "p";
  className?: string;
  staggerSec?: number;
}

export function MaskedHeading({
  lines,
  as = "h1",
  className = "",
  staggerSec = 0.09,
}: MaskedHeadingProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          {reduceMotion ? (
            <span className="block">{line}</span>
          ) : (
            <motion.span
              className="block will-change-transform"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.78,
                delay: idx * staggerSec,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}
