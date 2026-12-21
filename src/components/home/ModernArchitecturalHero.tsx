"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";

export function ModernArchitecturalHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Slow, weighted architectural parallax (cubic-bezier feel, zero bounce)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const cardTopY = useTransform(scrollYProgress, [0, 1], ["0px", "-42px"]);
  const cardBottomY = useTransform(scrollYProgress, [0, 1], ["0px", "28px"]);

  // Subtle interactive cursor focus spotlight over the architecture (right pane)
  const rawX = useMotionValue(68);
  const rawY = useMotionValue(46);
  const focusX = useSpring(rawX, { stiffness: 70, damping: 24 });
  const focusY = useSpring(rawY, { stiffness: 70, damping: 24 });

  // Subtle reticle drift offset
  const rawOffsetX = useMotionValue(0);
  const rawOffsetY = useMotionValue(0);
  const reticleX = useSpring(rawOffsetX, { stiffness: 55, damping: 22 });
  const reticleY = useSpring(rawOffsetY, { stiffness: 55, damping: 22 });

  const focusMask = useMotionTemplate`radial-gradient(circle 280px at ${focusX}% ${focusY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    rawX.set(px);
    rawY.set(py);
    rawOffsetX.set((px - 50) * 0.45);
    rawOffsetY.set((py - 50) * 0.35);
  }

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] flex flex-col justify-between pt-16 sm:pt-20 bg-midnight overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle Architectural Backdrop — Dimmed/Blurred Base + Sharp Cursor Focus Reveal */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY }}
        className="absolute inset-0 -top-8 -bottom-16 pointer-events-none select-none will-change-transform"
      >
        {/* Base architecture — centered & crisp on mobile, softly blurred on desktop */}
        <Image
          src="/images/dubai-obsidian-reflection.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_38%] lg:object-[62%_50%] opacity-60 sm:opacity-55 blur-0 lg:blur-[2px] brightness-110"
        />

        {/* Crisp architecture revealed smoothly by circular focus mask on desktop */}
        {!reduceMotion && (
          <motion.div
            style={{
              WebkitMaskImage: focusMask,
              maskImage: focusMask,
            }}
            className="hidden lg:block absolute inset-0"
          >
            <Image
              src="/images/dubai-obsidian-reflection.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[62%_50%] opacity-95 brightness-110"
            />
          </motion.div>
        )}

        {/* Warm champagne ambient rim light */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,_rgba(197,160,89,0.16)_0%,_rgba(4,22,40,0)_55%)] lg:bg-[radial-gradient(circle_at_72%_46%,_rgba(197,160,89,0.16)_0%,_rgba(4,22,40,0)_52%)]" />
        {/* Directional contrast vignette protecting headline legibility on desktop */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-midnight/90 via-midnight/52 to-midnight/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/35 to-midnight/50 lg:from-midnight/95 lg:via-transparent lg:to-midnight/35" />
      </motion.div>

      {/* Main Architectural Grid Stage */}
      <div className="relative z-10 flex-1 flex items-center py-12 sm:py-14 lg:py-8 xl:py-10">
        <Container wide className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Crisp Editorial Headline & Sharp CTAs */}
            <motion.div
              style={reduceMotion ? undefined : { y: textY }}
              className="lg:col-span-7 text-center lg:text-left will-change-transform"
            >
              <Eyebrow className="mb-7 lg:mb-5 !text-champagne/90">
                {SITE.subtitle} · Dubai
              </Eyebrow>

              <h1 className="text-hero text-ice">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Own Your
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-2 px-1 -mx-1">
                  <motion.span
                    className="block"
                    initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <em className="italic text-champagne-light">Narrative.</em>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 lg:mt-6 mx-auto lg:mx-0 text-[17px] sm:text-lg text-platinum/90 max-w-xl leading-[1.65] sm:leading-relaxed font-light"
              >
                Discreet reputation protection, crisis response, and strategic
                influence for names that carry weight.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-10 lg:mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-center lg:justify-start gap-3.5 sm:gap-4"
              >
                <Button href="/contact/" icon="arrow-up-right">
                  Book Private Consultation
                </Button>
                <Link
                  href="/contact/?service=crisis-management&urgent=true"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-6 border border-white/15 hover:border-champagne/70 bg-midnight/60 backdrop-blur-md text-platinum hover:text-ice font-sans text-xs uppercase tracking-[0.12em] rounded-none transition-colors duration-200"
                >
                  <span>Urgent Matter? Crisis Desk</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-silver group-hover:text-champagne group-hover:translate-x-1 transition-all"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Architectural Pane: Subtle Cursor-Shifting Reticle + Option A Redacted Brief Cards */}
            <div className="hidden lg:block lg:col-span-5 relative h-[370px] xl:h-[410px]">
              {/* Subtle Concentric Target Reticle (5-10% opacity) */}
              <motion.div
                aria-hidden="true"
                style={reduceMotion ? undefined : { x: reticleX, y: reticleY }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[380px] h-[380px] rounded-full border border-white/[0.08] flex items-center justify-center">
                  <div className="w-[260px] h-[260px] rounded-full border border-champagne/[0.14] flex items-center justify-center">
                    <div className="w-[140px] h-[140px] rounded-full border border-white/[0.08]" />
                  </div>
                </div>
              </motion.div>

              {/* Redacted Brief Card 01 (Upper Right) */}
              <motion.div
                style={reduceMotion ? undefined : { y: cardTopY }}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-2 xl:top-5 right-0 w-[290px] bg-midnight/65 backdrop-blur-md border border-white/[0.1] p-5 will-change-transform"
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-champagne">
                    Dossier · Confidentiality
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-silver">
                    Active
                  </span>
                </div>
                <p className="font-serif text-xl text-ice leading-snug">
                  Strict NDA Protocol. Zero unnecessary exposure.
                </p>
                {/* Minimalist redacted bars */}
                <div className="mt-4 space-y-2" aria-hidden="true">
                  <div className="h-1.5 w-4/5 bg-white/[0.08]" />
                  <div className="h-1.5 w-3/5 bg-white/[0.06]" />
                </div>
              </motion.div>

              {/* Redacted Brief Card 02 (Lower Left) */}
              <motion.div
                style={reduceMotion ? undefined : { y: cardBottomY }}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-2 xl:bottom-6 left-4 w-[300px] bg-navy/70 backdrop-blur-md border border-white/[0.1] p-5 will-change-transform"
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-silver">
                    Digital Narrative
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-champagne">
                    Verified
                  </span>
                </div>
                <p className="font-serif text-xl text-ice leading-snug">
                  Search alignment &amp; lawful content intervention.
                </p>
                <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                  <div className="h-1 w-10 bg-champagne/80" />
                  <div className="h-1 w-16 bg-white/[0.1]" />
                  <div className="h-1 flex-1 bg-white/[0.06]" />
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Architectural Status Strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-midnight/60 backdrop-blur-sm">
        <Container wide>
          <div className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-silver">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 sm:gap-x-6 gap-y-2">
              <span className="text-ice">24/7 Rapid Response</span>
              <span className="text-steel" aria-hidden="true">
                ·
              </span>
              <span>Dubai &amp; Global Reach</span>
              <span className="text-steel" aria-hidden="true">
                ·
              </span>
              <span>Strict NDA Protocol</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-[10px]">
              <span>Scroll</span>
              <span className="relative w-12 h-px bg-white/[0.15] overflow-hidden block">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-5 bg-champagne"
                  animate={reduceMotion ? undefined : { x: [-20, 48] }}
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
                  }
                />
              </span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
