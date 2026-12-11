"use client";

import { motion, useReducedMotion } from "motion/react";

interface DividerProps {
  className?: string;
  animate?: boolean;
}

export function Divider({ className = "", animate = true }: DividerProps) {
  const reduceMotion = useReducedMotion();

  if (!animate || reduceMotion) {
    return <div className={`h-px w-full bg-charcoal ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`h-px w-full origin-left bg-charcoal ${className}`}
    />
  );
}
