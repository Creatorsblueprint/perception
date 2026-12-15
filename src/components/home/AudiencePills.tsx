"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/src/content/audiences";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";

const CYCLE_MS = 3800;

export function AudiencePills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.2 });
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

  function handleFocus(id: string) {
    setPaused(true);
    setSelectedId(id);
  }

  const active = AUDIENCES.find((a) => a.id === selectedId) ?? AUDIENCES[0];

  return (
    <div ref={containerRef} className="pb-24 mb-24 border-b border-ink/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div>
          <Eyebrow tone="light" className="mb-3">
            02 / Who We Support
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

      {/* Open, Borderless 2-Column Editorial Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column (45%): Minimalist Interactive Vertical Index */}
        <div
          role="tablist"
          aria-label="Client profiles"
          className="lg:col-span-5 border-b border-ink/10"
        >
          {AUDIENCES.map((aud) => {
            const isSelected = aud.id === active.id;
            return (
              <button
                key={aud.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => handleFocus(aud.id)}
                onFocus={() => handleFocus(aud.id)}
                onClick={() => handleFocus(aud.id)}
                className={`relative w-full py-4 sm:py-4.5 border-t border-ink/10 flex items-baseline gap-4 text-left transition-opacity duration-300 ${
                  isSelected
                    ? "opacity-100 text-ink"
                    : "opacity-35 hover:opacity-75 text-ink"
                }`}
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-subtle shrink-0">
                  {aud.index}
                </span>
                <span className="font-serif text-xl sm:text-2xl leading-snug">
                  {aud.title}
                </span>

                {/* Animated Progress Hairline along the bottom divider */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-ink/10 overflow-hidden"
                  >
                    {isAutoCycling ? (
                      <motion.span
                        key={`progress-${aud.id}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: CYCLE_MS / 1000,
                          ease: "linear",
                        }}
                        className="block w-full h-full bg-midnight origin-left"
                      />
                    ) : (
                      <span className="block w-full h-full bg-midnight" />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column (55%): Borderless Floating Statement with Mask Reveal */}
        <div
          role="tabpanel"
          className="lg:col-span-7 lg:pl-8 flex flex-col justify-center min-h-[220px] sm:min-h-[260px]"
        >
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-subtle mb-5">
            {active.index} / 0{AUDIENCES.length} · {active.title}
          </span>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={active.id}
                initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduceMotion ? undefined : { y: "-100%", opacity: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl sm:text-5xl lg:text-[50px] text-ink leading-[1.12] max-w-2xl"
              >
                {active.summary}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-9">
            <Button
              href={`/who-we-support/#${active.id}`}
              variant="ghost"
              tone="light"
            >
              Explore Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

