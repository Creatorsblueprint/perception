"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/src/content/audiences";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

const CYCLE_MS = 3800;

export function AudiencePills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.25 });
  const reduceMotion = useReducedMotion();

  const [selectedId, setSelectedId] = useState(AUDIENCES[0].id);
  const [paused, setPaused] = useState(false);

  const isAutoCycling = inView && !paused && !reduceMotion;

  useEffect(() => {
    if (!isAutoCycling) return;

    const timer = window.setInterval(() => {
      setSelectedId((prev) => {
        const currentIdx = AUDIENCES.findIndex((a) => a.id === prev);
        const nextIdx = (currentIdx + 1) % AUDIENCES.length;
        return AUDIENCES[nextIdx].id;
      });
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoCycling]);

  function handleSelect(id: string) {
    setPaused(true);
    setSelectedId(id);
  }

  const active = AUDIENCES.find((a) => a.id === selectedId) ?? AUDIENCES[0];

  return (
    <div ref={containerRef} className="pb-20 mb-20 border-b border-sand">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <Eyebrow tone="light" className="mb-3">
            04 / Who We Support
          </Eyebrow>
          <h2 className="text-section text-ink">
            For Those Whose Names Carry Weight.
          </h2>
        </div>
        <Link
          href="/who-we-support/"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-ink-subtle transition-colors"
        >
          <span>All Profiles</span>
          <ArrowRight
            aria-hidden="true"
            className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>

      {/* Horizontal / Wrap Minimalist Pill Selector */}
      <div
        role="tablist"
        aria-label="Client profiles"
        className="flex flex-wrap gap-2.5 mb-8"
      >
        {AUDIENCES.map((aud) => {
          const isSelected = aud.id === active.id;
          return (
            <button
              key={aud.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelect(aud.id)}
              className={`relative overflow-hidden px-4 py-2.5 border font-sans text-xs sm:text-sm transition-colors duration-200 ${
                isSelected
                  ? "bg-midnight border-midnight text-ice"
                  : "border-sand bg-stone/40 text-ink hover:border-ink/60"
              }`}
            >
              <span>{aud.title}</span>
              {isSelected && isAutoCycling && (
                <motion.span
                  key={`progress-${aud.id}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-champagne origin-left"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Single Crisp Focused Output */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="border border-sand bg-stone/55 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              {active.index} · {active.title}
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-ink mt-2">
              {active.summary}
            </p>
          </div>
          <Link
            href={`/who-we-support/#${active.id}`}
            className="group shrink-0 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink border border-ink/40 hover:border-ink px-5 py-3 transition-colors"
          >
            <span>View Profile</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
