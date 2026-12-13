"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

export interface EditorialAccordionItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  description: string;
  href?: string;
  ctaLabel?: string;
}

interface EditorialAccordionProps {
  items: EditorialAccordionItem[];
  tone?: "dark" | "light";
  defaultOpenId?: string | null;
  columns?: 1 | 2;
  idPrefix?: string;
}

export function EditorialAccordion({
  items,
  tone = "dark",
  defaultOpenId = items[0]?.id ?? null,
  columns = 1,
  idPrefix = "editorial-acc",
}: EditorialAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const isLight = tone === "light";

  const gridClass =
    columns === 2
      ? "grid grid-cols-1 md:grid-cols-2 md:gap-x-12"
      : "flex flex-col";

  return (
    <div
      className={`${gridClass} border-b ${
        isLight ? "border-sand" : "border-charcoal"
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${idPrefix}-panel-${item.id}`;
        const btnId = `${idPrefix}-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`relative border-t transition-colors duration-200 ${
              isLight
                ? isOpen
                  ? "border-ink/40 bg-stone/55"
                  : "border-sand hover:border-ink/50"
                : isOpen
                ? "border-silver/50 bg-navy/55"
                : "border-charcoal hover:border-silver/50"
            }`}
          >
            {isOpen && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-champagne"
              />
            )}

            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 sm:py-6 px-4 sm:px-5 flex items-center justify-between gap-4 text-left group"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span
                  className={`font-mono text-xs tracking-[0.14em] shrink-0 transition-colors ${
                    isOpen
                      ? "text-champagne"
                      : isLight
                      ? "text-ink-subtle"
                      : "text-silver"
                  }`}
                >
                  {item.index}
                </span>
                <div className="min-w-0">
                  <span
                    className={`font-serif text-xl sm:text-2xl lg:text-[26px] block transition-colors ${
                      isLight
                        ? "text-ink group-hover:text-ink-subtle"
                        : "text-ice group-hover:text-silver"
                    }`}
                  >
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] block mt-0.5 ${
                        isLight ? "text-ink-subtle" : "text-silver/80"
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  )}
                </div>
              </div>

              <span
                className={`shrink-0 transition-colors ${
                  isOpen
                    ? "text-champagne"
                    : isLight
                    ? "text-ink-subtle group-hover:text-ink"
                    : "text-silver group-hover:text-ice"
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
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="px-4 sm:px-5 pb-6 pl-12 sm:pl-14 space-y-4"
              >
                <p
                  className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                    isLight ? "text-ink-muted" : "text-platinum/90"
                  }`}
                >
                  {item.description}
                </p>
                {item.href && (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isLight
                        ? "text-ink hover:text-ink-subtle"
                        : "text-ice hover:text-champagne"
                    }`}
                  >
                    <span>{item.ctaLabel ?? "Explore Practice"}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
