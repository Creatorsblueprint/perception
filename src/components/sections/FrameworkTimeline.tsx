"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FRAMEWORK_STEPS } from "@/src/content/framework";
import { Reveal } from "@/src/components/ui/Reveal";

export function FrameworkTimeline() {
  const [openStep, setOpenStep] = useState<string>(FRAMEWORK_STEPS[0]?.number ?? "");

  return (
    <>
      {/* Desktop: Full Vertical Architectural Timeline */}
      <div className="hidden lg:block relative pl-12 border-l border-sand space-y-12">
        {FRAMEWORK_STEPS.map((step, idx) => (
          <Reveal key={step.number} delay={idx * 0.04}>
            <div className="relative pb-10 border-b border-sand last:border-b-0 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[53px] top-1.5 w-2.5 h-2.5 bg-midnight border border-alabaster"
              />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle mb-2">
                {step.label}
              </p>
              <h3 className="font-serif text-4xl text-ink mb-3">
                {step.phase.charAt(0) + step.phase.slice(1).toLowerCase()}
              </h3>
              <p className="text-lg text-ink-muted leading-relaxed max-w-2xl">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Mobile: Compact 7-Stage Accordion */}
      <div className="lg:hidden border-t border-b border-sand divide-y divide-sand">
        {FRAMEWORK_STEPS.map((step) => {
          const isOpen = openStep === step.number;
          const panelId = `framework-step-${step.number}`;
          return (
            <div key={step.number}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenStep(isOpen ? "" : step.number)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle shrink-0">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl text-ink leading-tight truncate">
                    {step.phase.charAt(0) + step.phase.slice(1).toLowerCase()}
                  </h3>
                </div>
                <span className="w-8 h-8 border border-sand bg-stone/50 flex items-center justify-center text-ink shrink-0 rounded-none">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isOpen && (
                <div id={panelId} className="pb-5 pr-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-2">
                    {step.label}
                  </p>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
