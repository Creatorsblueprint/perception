"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/src/components/ui/Reveal";

export interface ResolvedAudienceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusAreas: readonly string[];
  image: string;
  recommendedServices: { slug: string; title: string }[];
}

interface WhoWeSupportShowcaseProps {
  items: ResolvedAudienceItem[];
}

export function WhoWeSupportShowcase({ items }: WhoWeSupportShowcaseProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const match = items.find((item) => item.id === hash);
      if (match) {
        setOpenId(match.id);
        requestAnimationFrame(() => {
          const el =
            document.getElementById(`mobile-${match.id}`) ??
            document.getElementById(match.id);
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [items]);

  return (
    <>
      {/* Desktop: Quick-Jump Anchor Bar + Full Editorial List */}
      <div className="hidden lg:block">
        <nav
          aria-label="Client profile quick links"
          className="flex gap-2 overflow-x-auto no-scrollbar pb-8 mb-8 border-b border-sand"
        >
          {items.map((aud) => (
            <a
              key={aud.id}
              href={`#${aud.id}`}
              className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 border border-sand bg-stone/50 hover:border-ink hover:bg-midnight hover:text-ice text-ink font-mono text-[11px] uppercase tracking-[0.12em] transition-colors rounded-none whitespace-nowrap"
            >
              <span className="text-ink-subtle">{aud.index}</span>
              <span>{aud.title}</span>
            </a>
          ))}
        </nav>

        <div className="divide-y divide-sand border-b border-sand">
          {items.map((audience) => (
            <article
              key={audience.id}
              id={audience.id}
              className="py-16 scroll-mt-28"
            >
              <Reveal>
                <div className="grid grid-cols-12 gap-12 items-start">
                  <div className="col-span-5">
                    <div className="relative aspect-[16/10] border border-sand overflow-hidden bg-midnight mb-6">
                      <Image
                        src={audience.image}
                        alt={audience.title}
                        fill
                        sizes="42vw"
                        className="object-cover"
                      />
                      <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-champagne bg-midnight/85 border border-white/[0.12] px-2.5 py-1">
                        {audience.index}
                      </span>
                    </div>
                    <h2 className="font-serif text-4xl text-ink">
                      {audience.title}
                    </h2>
                    <p className="mt-4 text-lg text-ink-muted leading-relaxed">
                      {audience.summary}
                    </p>
                  </div>

                  <div className="col-span-7 pt-2 space-y-6">
                    <ul className="space-y-4">
                      {audience.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-baseline gap-3.5 text-base text-ink-muted pb-3 border-b border-sand/60 last:border-b-0 last:pb-0"
                        >
                          <span className="text-ink-subtle font-mono text-xs shrink-0">
                            —
                          </span>
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-sand flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mr-1">
                        Typical Practices:
                      </span>
                      {audience.recommendedServices.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}/`}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink border border-sand bg-stone/40 px-3 py-1.5 hover:border-ink hover:bg-midnight hover:text-ice transition-colors rounded-none"
                        >
                          <span>{service.title}</span>
                          <ArrowRight
                            className="w-3 h-3"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile: Compact Sharp Accordion (Progressive Disclosure) */}
      <div className="lg:hidden border-t border-b border-sand divide-y divide-sand">
        {items.map((audience) => {
          const isOpen = openId === audience.id;
          const panelId = `who-panel-${audience.id}`;
          return (
            <article
              key={audience.id}
              id={`mobile-${audience.id}`}
              className="scroll-mt-24"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? "" : audience.id)}
                className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-ink-subtle shrink-0">
                    {audience.index}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-ink leading-tight truncate">
                    {audience.title}
                  </h2>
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
                <div id={panelId} className="pb-6 space-y-5">
                  <div className="relative aspect-[16/10] border border-sand overflow-hidden bg-midnight">
                    <Image
                      src={audience.image}
                      alt={audience.title}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {audience.summary}
                  </p>

                  <ul className="space-y-2.5 border-t border-sand/70 pt-4">
                    {audience.focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-baseline gap-3 text-sm text-ink-muted"
                      >
                        <span className="text-ink-subtle font-mono text-xs shrink-0">
                          —
                        </span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {audience.recommendedServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}/`}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink border border-sand bg-stone/50 px-3 py-1.5 hover:border-ink hover:bg-midnight hover:text-ice transition-colors rounded-none"
                      >
                        <span>{service.title}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle lg:hidden">
        Tap any profile to expand details
      </p>
    </>
  );
}
