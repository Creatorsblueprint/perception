"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";

interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
  href: string;
  visualType: "keynote-bento" | "keynote-protocol" | "image";
  image?: string;
  imageAlt?: string;
  caption: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: "protect-restore",
    index: "01",
    title: "Protect & Restore",
    tagline: "Perception Protect · Restore",
    summary:
      "Lawful defamation intervention, impersonation reporting, search visibility repair, and long-term digital safeguards.",
    highlights: [
      "Reputation Audits",
      "Content Removal Assistance",
      "Search Protection",
    ],
    href: "/services/protection-restoration/",
    visualType: "keynote-bento",
    caption: "Lawful Intervention & Sustainable Recovery",
  },
  {
    id: "crisis-response",
    index: "02",
    title: "Crisis Response",
    tagline: "Perception Response",
    summary:
      "Rapid situation assessment, disciplined public statements, interview preparation, and fact-based misinformation containment.",
    highlights: [
      "Rapid Assessment",
      "Statement Control",
      "Legal & Media Alignment",
    ],
    href: "/services/crisis-management/",
    visualType: "keynote-protocol",
    caption: "Immediate Attention. Measured Execution.",
  },
  {
    id: "media-amplify",
    index: "03",
    title: "Media & Amplify",
    tagline: "Perception Amplify · Elevate",
    summary:
      "Strategic regional press, executive interviews, and multilingual amplification across 450+ vetted creators.",
    highlights: [
      "Regional Press",
      "Executive Positioning",
      "450+ Creator Network",
    ],
    href: "/services/media-communications/",
    visualType: "image",
    image: "/images/editorial-media-studio.jpg",
    imageAlt: "Private executive media and interview studio",
    caption: "Credibility Meets Visibility",
  },
  {
    id: "private-advisory",
    index: "04",
    title: "Private Advisory",
    tagline: "Perception Private",
    summary:
      "Signed non-disclosure agreements, dedicated channels, and bespoke executive counsel with zero standardised packages.",
    highlights: ["Signed NDAs", "Dedicated Channel", "Client-Approved Only"],
    href: "/services/private-advisory/",
    visualType: "image",
    image: "/images/private-advisory-lounge.jpg",
    imageAlt: "Private executive consultation suite in Dubai",
    caption: "Discretion Is Not Optional",
  },
];

const PROTECT_KEYNOTE_TILES = [
  { metric: "Lawful", detail: "Intervention & takedown grounds" },
  { metric: "360°", detail: "Comprehensive footprint audit" },
  { metric: "Search", detail: "Google visibility restructuring" },
  { metric: "Ongoing", detail: "Long-term risk safeguards" },
] as const;

const CRISIS_STEPS = [
  { step: "01", title: "Assess", detail: "Rapid exposure triage" },
  { step: "02", title: "Contain", detail: "Fact-based response" },
  { step: "03", title: "Align", detail: "Legal & media counsel" },
  { step: "04", title: "Recover", detail: "Post-crisis rebuilding" },
] as const;

export function CapabilitiesStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const nextIdx = Math.min(
      CAPABILITIES.length - 1,
      Math.max(0, Math.floor(latest * CAPABILITIES.length))
    );
    const nextId = CAPABILITIES[nextIdx].id;
    setActiveId((prev) => (prev === nextId ? prev : nextId));
  });

  function handleSelect(id: string, idx: number) {
    setActiveId(id);
    if (
      !reduceMotion &&
      sectionRef.current &&
      typeof window !== "undefined" &&
      window.innerWidth >= 1024
    ) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetProgress = (idx + 0.12) / CAPABILITIES.length;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: "smooth",
      });
    }
  }

  const active =
    CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      ref={sectionRef}
      className={`relative bg-alabaster text-ink-muted border-t border-sand ${
        reduceMotion ? "" : "lg:h-[260vh]"
      }`}
    >
      <div
        className={`py-24 sm:py-28 lg:py-20 ${
          reduceMotion
            ? ""
            : "lg:sticky lg:top-0 lg:min-h-[100svh] lg:flex lg:items-center"
        }`}
      >
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div>
              <Eyebrow tone="light" className="mb-3">
                04 / Capabilities
              </Eyebrow>
              <h2 className="text-section text-ink max-w-2xl">
                Precision Across Every Dimension of Reputation.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/services/" variant="ghost" tone="light">
                All 7 Practices
              </Button>
              <Button href="/process/" variant="ghost" tone="light">
                7-Stage Process
              </Button>
            </div>
          </div>

          {!reduceMotion && (
            <div className="hidden lg:block h-px w-full bg-sand mb-8 overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full bg-champagne origin-left will-change-transform"
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Scroll-Synced Selector */}
            <div className="lg:col-span-6 flex flex-col justify-between border-b border-sand">
              {CAPABILITIES.map((item, idx) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id, idx)}
                    aria-pressed={isSelected}
                    className={`relative w-full text-left py-5 sm:py-6 px-5 border-t transition-colors duration-200 flex items-center justify-between gap-4 ${
                      isSelected
                        ? "border-ink/40 bg-stone/70"
                        : "border-sand hover:bg-stone/35"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 inset-y-0 w-[3px] bg-champagne"
                      />
                    )}
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] ${
                          isSelected ? "text-ink" : "text-ink-subtle"
                        }`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <span className="font-serif text-3xl sm:text-4xl text-ink block leading-none">
                          {item.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle block mt-2">
                          {item.tagline}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "text-ink translate-x-0.5"
                          : "text-ink-subtle opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Dynamic Stage with Apple Keynote Bento / Editorial Photo */}
            <SpotlightCard className="lg:col-span-6 border border-sand bg-midnight text-platinum p-7 sm:p-10 flex flex-col justify-between min-h-[430px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col justify-between gap-8"
                >
                  {active.visualType === "image" && active.image && (
                    <div className="relative aspect-[16/9] border border-charcoal overflow-hidden bg-navy">
                      <Image
                        src={active.image}
                        alt={active.imageAlt ?? active.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
                      <span className="absolute bottom-3.5 left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                        {active.caption}
                      </span>
                    </div>
                  )}

                  {active.visualType === "keynote-bento" && (
                    <div className="grid grid-cols-2 border-t border-l border-charcoal bg-navy/55">
                      {PROTECT_KEYNOTE_TILES.map((tile) => (
                        <div
                          key={tile.metric}
                          className="border-r border-b border-charcoal p-5"
                        >
                          <p className="font-serif text-3xl sm:text-4xl text-ice leading-none">
                            {tile.metric}
                          </p>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-silver">
                            {tile.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {active.visualType === "keynote-protocol" && (
                    <div className="border border-charcoal bg-navy/55 p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                          {active.caption}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                          Response Protocol
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5">
                        {CRISIS_STEPS.map((s, idx) => (
                          <div key={s.step} className="space-y-2">
                            <div
                              className={`h-1 w-full ${
                                idx === 0
                                  ? "bg-champagne"
                                  : idx === 1
                                  ? "bg-champagne/65"
                                  : "bg-charcoal"
                              }`}
                            />
                            <p className="font-mono text-[10px] text-silver">
                              {s.step}
                            </p>
                            <p className="font-serif text-xl text-ice leading-none">
                              {s.title}
                            </p>
                            <p className="text-[11px] text-platinum/80 leading-snug">
                              {s.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-5">
                    <p className="font-serif text-2xl sm:text-[28px] text-ice leading-snug">
                      {active.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {active.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver border border-charcoal px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-charcoal flex items-center justify-between">
                      <Link
                        href={active.href}
                        className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-champagne hover:text-ice transition-colors"
                      >
                        <span>Explore {active.title}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                      <span className="font-mono text-[10px] text-silver">
                        {active.index} / 04
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </Container>
      </div>
    </section>
  );
}

