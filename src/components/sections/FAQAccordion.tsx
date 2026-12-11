"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { ServiceFAQ } from "@/src/content/services";
import { JsonLd } from "@/src/components/seo/JsonLd";

interface FAQAccordionProps {
  faqs: ServiceFAQ[];
  idPrefix?: string;
}

export function FAQAccordion({ faqs, idPrefix = "faq" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="border-b border-charcoal">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `${idPrefix}-panel-${idx}`;
          const buttonId = `${idPrefix}-button-${idx}`;

          return (
            <div key={faq.question} className="border-t border-charcoal">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group"
                >
                  <span className="font-serif text-2xl sm:text-[26px] text-ice group-hover:text-silver transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span className="mt-1.5 shrink-0 text-silver group-hover:text-ice transition-colors">
                    {isOpen ? (
                      <Minus className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Plus className="w-5 h-5" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-7 pr-8 max-w-3xl"
                >
                  <p className="text-base text-platinum leading-relaxed">
                    {faq.answer}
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
