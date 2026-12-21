"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

interface ParallaxTestimonialsProps {
  items: Testimonial[];
}

export function ParallaxTestimonials({ items }: ParallaxTestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  if (items.length === 0) return null;

  const leftItems = items.filter((_, i) => i % 2 === 0);
  const rightItems = items.filter((_, i) => i % 2 === 1);

  return (
    <section
      ref={sectionRef}
      className="bg-alabaster text-ink-muted border-t border-sand py-28 sm:py-36 overflow-hidden"
    >
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <Eyebrow tone="light" className="mb-4">
              04 / Private Client Feedback
            </Eyebrow>
            <h2 className="text-section text-ink">Proof, Not Promises.</h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-ink-subtle">
            Confidential Mandates · Anonymous
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          <motion.div
            style={reduceMotion ? undefined : { y: leftY }}
            className="space-y-6 lg:space-y-8 will-change-transform"
          >
            {leftItems.map((item) => {
              const displayIdx = items.indexOf(item) + 1;
              return (
                <blockquote
                  key={item.id}
                  className="border border-sand bg-stone/60 hover:bg-stone/90 transition-colors p-8 sm:p-11 rounded-none flex flex-col justify-between gap-8"
                >
                  <div className="space-y-5">
                    <span className="font-mono text-xs text-ink-subtle tracking-[0.14em] block">
                      {String(displayIdx).padStart(2, "0")}
                    </span>
                    <p className="font-serif text-2xl sm:text-[28px] text-ink leading-[1.3]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-5 border-t border-sand flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                      {item.attribution}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                      {item.role}
                    </span>
                  </footer>
                </blockquote>
              );
            })}
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { y: rightY }}
            className="space-y-6 lg:space-y-8 md:mt-12 will-change-transform"
          >
            {rightItems.map((item) => {
              const displayIdx = items.indexOf(item) + 1;
              return (
                <blockquote
                  key={item.id}
                  className="border border-sand bg-stone/60 hover:bg-stone/90 transition-colors p-8 sm:p-11 rounded-none flex flex-col justify-between gap-8"
                >
                  <div className="space-y-5">
                    <span className="font-mono text-xs text-ink-subtle tracking-[0.14em] block">
                      {String(displayIdx).padStart(2, "0")}
                    </span>
                    <p className="font-serif text-2xl sm:text-[28px] text-ink leading-[1.3]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-5 border-t border-sand flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                      {item.attribution}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                      {item.role}
                    </span>
                  </footer>
                </blockquote>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
