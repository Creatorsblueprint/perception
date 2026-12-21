"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Button } from "@/src/components/ui/Button";
import { OpticalLightCanvas } from "@/src/components/home/OpticalLightCanvas";

export function PerceptionHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Smooth spring-tracked optical lens inside the reflection plane
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const lensX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const lensY = useSpring(rawY, { stiffness: 120, damping: 24 });
  const [hasInteracted, setHasInteracted] = useState(false);

  // Auto-orbit the optical lens gently before cursor interaction (alive on load & mobile)
  useEffect(() => {
    if (reduceMotion || hasInteracted) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) * 0.00075;
      rawX.set(50 + Math.sin(elapsed) * 34);
      rawY.set(50 + Math.cos(elapsed * 1.4) * 18);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion, hasInteracted, rawX, rawY]);

  const lensMask = useMotionTemplate`radial-gradient(circle 165px at ${lensX}% ${lensY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)`;
  const reticleLeft = useMotionTemplate`${lensX}%`;
  const reticleTop = useMotionTemplate`${lensY}%`;

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduceMotion || !reflectionRef.current) return;
    setHasInteracted(true);
    const rect = reflectionRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    rawX.set(Math.max(0, Math.min(100, px)));
    rawY.set(Math.max(0, Math.min(100, py)));
  }

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-16 overflow-hidden bg-midnight"
    >
      {/* Live Volumetric Light-Field Canvas */}
      <OpticalLightCanvas />

      {/* Subtle architectural concentric focal ring watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30"
      >
        <div className="w-[min(86vw,780px)] aspect-square rounded-full border border-white/[0.06] flex items-center justify-center">
          <div className="w-[70%] aspect-square rounded-full border border-champagne/[0.12] flex items-center justify-center">
            <div className="w-[48%] aspect-square rounded-full border border-white/[0.06]" />
          </div>
        </div>
      </div>

      <Container wide className="relative z-10 flex-1 flex flex-col justify-center">
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { y: stageY, opacity: stageOpacity, scale: stageScale }
          }
          className="text-center will-change-transform"
        >
          {/* Floating Minimal Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill mb-8 sm:mb-10">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-champagne">
              {SITE.regionLine}
            </span>
          </div>

          {/* Primary Monumental Headline */}
          <div className="overflow-hidden">
            <motion.h1
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-hero text-ice"
            >
              Own Your{" "}
              <em className="font-serif italic font-normal text-champagne-light tracking-[-0.01em] pr-1">
                Narrative.
              </em>
            </motion.h1>
          </div>

          {/* Luminous Horizon Mirror Plane */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 sm:mt-4 max-w-4xl h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Interactive Dual-Perspective Obsidian Mirror Reflection */}
          <div
            ref={reflectionRef}
            className="relative mx-auto max-w-5xl py-3 sm:py-5 overflow-hidden select-none"
          >
            {/* Base inverted blurred reflection (shows a different perspective) */}
            <p
              aria-hidden="true"
              className="font-display font-medium tracking-[-0.035em] text-[clamp(1.65rem,4.4vw,4.25rem)] leading-[1] text-silver/45 blur-[2px] scale-y-[-1] hero-reflection-mask"
            >
              Control How You&apos;re Seen.
            </p>

            {/* Optical Perception Lens Layer — razor-sharp champagne reflection */}
            <motion.div
              aria-hidden="true"
              style={
                reduceMotion
                  ? undefined
                  : {
                      WebkitMaskImage: lensMask,
                      maskImage: lensMask,
                    }
              }
              className="absolute inset-0 flex items-center justify-center py-3 sm:py-5 pointer-events-none"
            >
              <p className="font-display font-medium tracking-[-0.035em] text-[clamp(1.65rem,4.4vw,4.25rem)] leading-[1] text-champagne-light scale-y-[-1] hero-reflection-mask">
                Control How You&apos;re Seen.
              </p>
            </motion.div>

            {/* Crisp Glass Reticle Ring following the lens */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                style={{ left: reticleLeft, top: reticleTop }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-28 sm:w-44 h-28 sm:h-44 rounded-full border border-champagne/30 bg-white/[0.015] backdrop-blur-[1px] shadow-[0_0_40px_rgba(197,160,89,0.12)]"
              />
            )}
          </div>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-platinum/85 max-w-xl mx-auto leading-relaxed font-light">
            Private reputation management and strategic communications for names
            that matter.
          </p>

          {/* Clean 2026 Pill CTAs */}
          <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Button href="/contact/">{SITE.ctaLabel}</Button>
            <Button
              href="/contact/?service=crisis-management&urgent=true"
              variant="secondary"
            >
              Crisis Desk
            </Button>
          </div>
        </motion.div>
      </Container>

      {/* Bottom minimal cue */}
      <div className="relative z-10 mt-10 flex items-center justify-center">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-silver/80">
          <span>Move to focus</span>
          <span className="w-10 h-px bg-white/15 relative overflow-hidden block">
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-4 bg-champagne"
              animate={reduceMotion ? undefined : { x: [-16, 40] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
              }
            />
          </span>
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}
