"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

interface CountUpProps {
  value: number;
  suffix?: string;
}

export function CountUp({ value, suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  // Always initialize with the real target value so static HTML and initial paint never show 0.
  const [current, setCurrent] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || reduceMotion || hasAnimated.current) return;
    hasAnimated.current = true;

    const from = Math.round(value * 0.55);
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reduceMotion]);

  const displayed = reduceMotion ? value : current;

  return (
    <span ref={ref} className="tabular-nums">
      {displayed}
      {suffix}
    </span>
  );
}
