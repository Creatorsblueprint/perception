"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STRATEGY_SCENARIOS } from "@/src/content/framework";
import { getServiceBySlug } from "@/src/content/services";

export function ScenarioTabs() {
  const [activeId, setActiveId] = useState(STRATEGY_SCENARIOS[0].id);
  const current =
    STRATEGY_SCENARIOS.find((s) => s.id === activeId) ?? STRATEGY_SCENARIOS[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Strategy scenarios"
        className="flex overflow-x-auto no-scrollbar border-b border-charcoal"
      >
        {STRATEGY_SCENARIOS.map((scenario, idx) => {
          const selected = scenario.id === current.id;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(scenario.id)}
              className={`shrink-0 px-4 sm:px-5 py-3.5 sm:py-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] border-b-2 transition-colors text-left rounded-none whitespace-nowrap ${
                selected
                  ? "border-champagne text-ice bg-navy/80"
                  : "border-transparent text-silver hover:text-ice"
              }`}
            >
              <span
                className={`mr-2 ${selected ? "text-champagne" : "opacity-60"}`}
              >
                0{idx + 1}
              </span>
              {scenario.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="border border-t-0 border-charcoal bg-navy/60 p-5 sm:p-10 lg:p-12 rounded-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne mb-3">
              Illustrative Roadmap
            </p>
            <h3 className="font-serif text-2xl sm:text-4xl text-ice leading-tight">
              {current.title}
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <ul className="space-y-4">
              {current.points.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-baseline gap-4 pb-4 border-b border-charcoal/70 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-champagne/85 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-lg text-platinum leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-charcoal flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-silver mr-1">
                Relevant Dimensions:
              </span>
              {current.recommendedServices.map((slug) => {
                const service = getServiceBySlug(slug);
                if (!service) return null;
                return (
                  <Link
                    key={slug}
                    href={`/services/${slug}/`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-ice border border-white/15 px-3 py-1.5 hover:border-champagne hover:text-champagne-light transition-colors rounded-none"
                  >
                    <span>{service.title}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
