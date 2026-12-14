"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

interface TestimonialCarouselProps {
  items: Testimonial[];
}

export function TestimonialCarousel({ items }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  if (items.length === 0) return null;

  const current = items[index] ?? items[0];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % items.length);

  return (
    <section className="bg-navy border-t border-charcoal py-28 sm:py-36 lg:py-44">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <Eyebrow className="mb-4">04 / Results From Our Network</Eyebrow>
            <h2 className="text-section text-ice">Proof, Not Promises.</h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-silver">
            Confidential Mandates · Anonymous Client Feedback
          </p>
        </div>

        <div className="border-t border-b border-charcoal py-12 sm:py-16">
          <div className="min-h-[180px] sm:min-h-[200px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-4xl"
              >
                <p className="font-serif text-2xl sm:text-4xl lg:text-[42px] text-ice leading-[1.24]">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.14em]">
                  <span className="text-champagne">{current.attribution}</span>
                  <span className="text-steel">·</span>
                  <span className="text-silver">{current.role}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.14em] text-silver">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 border border-charcoal hover:border-champagne/70 flex items-center justify-center text-ice hover:text-champagne transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 border border-charcoal hover:border-champagne/70 flex items-center justify-center text-ice hover:text-champagne transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
