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
        className="flex flex-wrap border-b border-charcoal gap-2 sm:gap-0"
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
              className={`px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] border-b-2 transition-colors text-left ${
                selected
                  ? "border-ice text-ice bg-slate/30"
                  : "border-transparent text-silver hover:text-ice"
              }`}
            >
              <span className="mr-2 opacity-60">0{idx + 1}</span>
              {scenario.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="border border-t-0 border-charcoal bg-navy/60 p-8 sm:p-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-silver mb-3">
              Illustrative Roadmap
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-ice leading-tight">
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
                  <span className="font-mono text-xs text-silver">
                    0{idx + 1}
                  </span>
                  <span className="text-base sm:text-lg text-platinum">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-charcoal flex flex-wrap items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Relevant Dimensions:
              </span>
              {current.recommendedServices.map((slug) => {
                const service = getServiceBySlug(slug);
                if (!service) return null;
                return (
                  <Link
                    key={slug}
                    href={`/services/${slug}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.1em] text-ice border border-charcoal px-3 py-1.5 hover:border-silver transition-colors"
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
