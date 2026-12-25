"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface LegalSectionItem {
  heading: string;
  body: string;
}

interface LegalSectionsProps {
  sections: readonly LegalSectionItem[];
  idPrefix: string;
}

export function LegalSections({ sections, idPrefix }: LegalSectionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Desktop: All Clauses Expanded */}
      <div className="hidden md:block mt-12 space-y-10 border-t border-charcoal pt-10">
        {sections.map((section) => (
          <div key={section.heading} className="space-y-3">
            <h2 className="font-serif text-3xl text-ice">{section.heading}</h2>
            <p className="text-base text-platinum leading-relaxed">
              {section.body}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile: Collapsible Clause Accordion */}
      <div className="md:hidden mt-8 border-t border-b border-charcoal divide-y divide-charcoal">
        {sections.map((section, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `${idPrefix}-clause-${idx}`;
          return (
            <div key={section.heading}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left"
              >
                <h2
                  className={`font-serif text-xl leading-snug transition-colors ${
                    isOpen ? "text-champagne-light" : "text-ice"
                  }`}
                >
                  {section.heading}
                </h2>
                <span
                  className={`shrink-0 ${
                    isOpen ? "text-champagne" : "text-silver"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
              </button>
              {isOpen && (
                <div id={panelId} className="pb-5 pr-2">
                  <p className="text-sm text-platinum leading-relaxed">
                    {section.body}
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
