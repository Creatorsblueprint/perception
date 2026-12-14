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

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const apertureY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-end pt-32 pb-12 sm:pb-16 overflow-hidden bg-midnight"
    >
      {/* Subtle Parallax Architectural Backdrop */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY }}
        className="absolute inset-0 -top-10 -bottom-16 pointer-events-none select-none will-change-transform"
      >
        <Image
          src="/images/dubai-architecture-editorial.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%] opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/75 to-midnight/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/70 to-transparent" />
      </motion.div>

      {/* Subtle Counter-Parallax Aperture */}
      <motion.div
        style={reduceMotion ? undefined : { y: apertureY }}
        className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-12 opacity-85 pointer-events-none will-change-transform"
      >
        <ApertureGraphic
          size="hero"
          className="w-[440px] h-[440px] sm:w-[600px] sm:h-[600px] lg:w-[680px] lg:h-[680px]"
        />
      </motion.div>

      <Container wide className="relative z-10">
        <div className="max-w-4xl">
          <Eyebrow className="mb-6 !text-champagne/90">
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
              className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-6 border border-charcoal hover:border-champagne/70 bg-midnight/60 backdrop-blur-sm text-platinum hover:text-ice font-sans text-xs uppercase tracking-[0.12em] transition-colors duration-200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              <span>Urgent Matter? Crisis Desk</span>
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-silver group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-charcoal/80 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
            {SITE.regionLine}
          </p>

          <div className="hidden sm:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
            <span>Scroll</span>
            <span className="relative w-10 h-px bg-charcoal overflow-hidden block">
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-4 bg-champagne"
                animate={reduceMotion ? undefined : { x: [-16, 40] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                }
              />
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
