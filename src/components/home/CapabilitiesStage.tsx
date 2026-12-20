"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";

interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
  href: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: "protect-restore",
    index: "01",
    title: "Protect & Restore",
    tagline: "Protect · Restore",
    summary:
      "Lawful intervention, impersonation reporting, search repair, and long-term digital safeguards.",
    highlights: ["Reputation Audits", "Content Removal Assistance", "Search Protection"],
    href: "/services/protection-restoration/",
  },
  {
    id: "crisis-response",
    index: "02",
    title: "Crisis Response",
    tagline: "Response",
    summary:
      "Rapid assessment, disciplined statements, and fact-based misinformation containment.",
    highlights: ["Rapid Assessment", "Statement Control", "Legal & Media Alignment"],
    href: "/services/crisis-management/",
  },
  {
    id: "media-amplify",
    index: "03",
    title: "Media & Amplify",
    tagline: "Amplify · Elevate",
    summary:
      "Regional press, executive interviews, and multilingual amplification across 450+ creators.",
    highlights: ["Regional Press", "Executive Positioning", "450+ Creator Network"],
    href: "/services/media-communications/",
  },
  {
    id: "private-advisory",
    index: "04",
    title: "Private Advisory",
    tagline: "Private",
    summary:
      "Signed NDAs, a dedicated channel, and bespoke counsel with no standardised packages.",
    highlights: ["Signed NDAs", "Dedicated Channel", "Client-Approved Only"],
    href: "/services/private-advisory/",
  },
];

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

  return (
    <section
      ref={sectionRef}
      className={`relative bg-alabaster text-ink-muted border-t border-sand ${
        reduceMotion ? "" : "lg:h-[240vh]"
      }`}
    >
      <div
        className={`py-24 sm:py-28 lg:py-16 ${
          reduceMotion
            ? ""
            : "lg:sticky lg:top-0 lg:min-h-[100svh] lg:flex lg:items-center"
        }`}
      >
        <Container className="w-full">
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

          {/* Full-width interactive editorial list */}
          <div className="border-b border-ink/15">
            {CAPABILITIES.map((item, idx) => {
              const isOpen = item.id === activeId;
              return (
                <div key={item.id} className="relative border-t border-ink/15">
                  {/* Active hairline */}
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleX: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -top-px left-0 right-0 h-px bg-champagne origin-left"
                  />

                  <button
                    type="button"
                    onClick={() => handleSelect(item.id, idx)}
                    aria-expanded={isOpen}
                    className="group w-full flex items-baseline justify-between gap-6 py-6 sm:py-8 text-left"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] shrink-0 transition-colors ${
                          isOpen ? "text-champagne" : "text-ink-subtle"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1] tracking-tight transition-all duration-500 ${
                          isOpen
                            ? "text-ink translate-x-0"
                            : "text-ink/35 group-hover:text-ink/70 group-hover:translate-x-2"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`hidden sm:block font-mono text-[10px] uppercase tracking-[0.16em] shrink-0 transition-opacity ${
                        isOpen ? "text-ink-subtle opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.tagline}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-8 sm:pb-10 pl-0 sm:pl-[4.5rem] lg:pl-[7.2rem]">
                          <p className="lg:col-span-6 font-serif text-xl sm:text-2xl text-ink leading-snug">
                            {item.summary}
                          </p>
                          <div className="lg:col-span-6 flex flex-col gap-5 lg:items-end lg:text-right">
                            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 lg:justify-end font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                              {item.highlights.map((tag) => (
                                <li key={tag}>{tag}</li>
                              ))}
                            </ul>
                            <Link
                              href={item.href}
                              className="group/link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
                            >
                              <span>Explore {item.title}</span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {!reduceMotion && (
            <div className="hidden lg:block mt-6 h-px w-full bg-ink/10 overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full bg-champagne origin-left will-change-transform"
              />
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
