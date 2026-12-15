"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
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

  const leftY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  if (items.length === 0) return null;

  const leftItems = items.filter((_, i) => i % 2 === 0);
  const rightItems = items.filter((_, i) => i % 2 === 1);

  return (
    <section
      ref={sectionRef}
      className="bg-navy border-t border-charcoal py-28 sm:py-36 lg:py-44 overflow-hidden"
    >
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <Eyebrow className="mb-4">04 / Results From Our Network</Eyebrow>
            <h2 className="text-section text-ice">Proof, Not Promises.</h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-silver">
            Confidential Mandates · Anonymous Client Feedback
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Left Column */}
          <motion.div
            style={reduceMotion ? undefined : { y: leftY }}
            className="space-y-6 lg:space-y-8 will-change-transform"
          >
            {leftItems.map((item) => {
              const displayIdx = items.indexOf(item) + 1;
              return (
                <SpotlightCard
                  key={item.id}
                  className="border border-charcoal bg-midnight/65 p-8 sm:p-11"
                >
                  <blockquote className="flex flex-col justify-between gap-8">
                    <div className="space-y-5">
                      <span className="font-mono text-xs text-champagne tracking-[0.14em] block">
                        {String(displayIdx).padStart(2, "0")}
                      </span>
                      <p className="font-serif text-2xl sm:text-[28px] text-ice leading-[1.3]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-5 border-t border-charcoal/80 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ice">
                        {item.attribution}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                        {item.role}
                      </span>
                    </footer>
                  </blockquote>
                </SpotlightCard>
              );
            })}
          </motion.div>

          {/* Right Column (Counter-parallax + vertical editorial offset) */}
          <motion.div
            style={reduceMotion ? undefined : { y: rightY }}
            className="space-y-6 lg:space-y-8 md:mt-12 will-change-transform"
          >
            {rightItems.map((item) => {
              const displayIdx = items.indexOf(item) + 1;
              return (
                <SpotlightCard
                  key={item.id}
                  className="border border-charcoal bg-midnight/65 p-8 sm:p-11"
                >
                  <blockquote className="flex flex-col justify-between gap-8">
                    <div className="space-y-5">
                      <span className="font-mono text-xs text-champagne tracking-[0.14em] block">
                        {String(displayIdx).padStart(2, "0")}
                      </span>
                      <p className="font-serif text-2xl sm:text-[28px] text-ice leading-[1.3]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-5 border-t border-charcoal/80 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ice">
                        {item.attribution}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                        {item.role}
                      </span>
                    </footer>
                  </blockquote>
                </SpotlightCard>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
