"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { ApertureGraphic } from "@/src/components/ui/ApertureGraphic";
import { MaskedHeading } from "@/src/components/ui/MaskedHeading";

export function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Dramatic multi-plane parallax layers
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.2]);
  const apertureY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const apertureScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const apertureRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-end pt-32 pb-12 sm:pb-16 overflow-hidden bg-midnight"
    >
      {/* Plane 1: Visible Twilight Dubai Architecture Backdrop */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-12 -bottom-24 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/dubai-architecture-editorial.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_18%] opacity-45 sm:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/70 to-midnight/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/60 to-transparent" />
      </motion.div>

      {/* Plane 2: Optical Counter-Parallax Aperture */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { y: apertureY, scale: apertureScale, rotate: apertureRotate }
        }
        className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-10 opacity-90 pointer-events-none will-change-transform"
      >
        <ApertureGraphic
          size="hero"
          className="w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] lg:w-[680px] lg:h-[680px]"
        />
      </motion.div>

      {/* Plane 3: Foreground Typography & Conversion Triage */}
      <Container wide className="relative z-10">
        <motion.div
          style={reduceMotion ? undefined : { y: textY, opacity: textOpacity }}
          className="max-w-4xl will-change-transform"
        >
          <Eyebrow className="mb-6 !text-champagne/95">
            {SITE.subtitle} · Dubai
          </Eyebrow>

          <MaskedHeading
            as="h1"
            className="text-hero text-ice"
            lines={[
              "Own Your",
              <em key="narrative" className="italic text-silver">
                Narrative.
              </em>,
            ]}
          />

          <p className="mt-7 text-lg sm:text-xl text-platinum max-w-xl leading-relaxed font-light">
            Discreet reputation protection, crisis response, and strategic
            influence for names that carry weight.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Button href="/contact/">{SITE.ctaLabel}</Button>
            <Link
              href="/contact/?service=crisis-management&urgent=true"
              className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-6 border border-charcoal hover:border-champagne/70 bg-midnight/70 backdrop-blur-sm text-platinum hover:text-ice font-sans text-xs uppercase tracking-[0.12em] transition-colors duration-200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              <span>Urgent Matter? Crisis Desk</span>
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-silver group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </motion.div>

        <div className="mt-14 pt-6 border-t border-charcoal/80 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
            {SITE.regionLine}
          </p>

          <div className="hidden sm:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
            <span>Scroll</span>
            <span className="relative w-12 h-px bg-charcoal overflow-hidden block">
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-5 bg-champagne"
                animate={reduceMotion ? undefined : { x: [-20, 48] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 1.7, repeat: Infinity, ease: "easeInOut" }
                }
              />
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
