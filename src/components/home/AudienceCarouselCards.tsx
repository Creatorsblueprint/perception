"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AUDIENCES } from "@/src/content/audiences";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";

const AUDIENCE_IMAGES: Record<string, string> = {
  "entrepreneurs-founders": "/images/audience-entrepreneurs.jpg",
  "actors-celebrities": "/images/audience-actors.jpg",
  "hnw-uhnw": "/images/audience-hnw.jpg",
  "ceos-business-leaders": "/images/audience-ceos.jpg",
  "family-offices": "/images/audience-family-offices.jpg",
  "public-figures-creators": "/images/audience-creators.jpg",
  "corporations-organisations": "/images/audience-corporations.jpg",
};

export function AudienceCarouselCards() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollTrack(direction: "prev" | "next") {
    if (!trackRef.current) return;
    const distance = Math.min(420, trackRef.current.clientWidth * 0.8);
    trackRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <div className="pb-14 mb-14 sm:pb-20 sm:mb-20 border-b border-sand">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <Eyebrow tone="light" className="mb-3">
            02 / Who We Support
          </Eyebrow>
          <h2 className="text-section text-ink">
            For Those Whose Names Carry Weight.
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Button
            href="/who-we-support/"
            variant="ghost"
            tone="light"
            icon="arrow-up-right"
          >
            All Profiles
          </Button>
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll client profiles left"
              className="w-11 h-11 border border-sand hover:border-ink bg-stone/40 hover:bg-midnight hover:text-ice text-ink flex items-center justify-center rounded-none transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll client profiles right"
              className="w-11 h-11 border border-sand hover:border-ink bg-stone/40 hover:bg-midnight hover:text-ice text-ink flex items-center justify-center rounded-none transition-colors duration-200"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Sharp-Cornered Card Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
        aria-label="Client profiles"
      >
        {AUDIENCES.map((aud) => (
          <Link
            key={aud.id}
            href={`/who-we-support/#${aud.id}`}
            className="group snap-start shrink-0 w-[80vw] max-w-[320px] sm:w-[325px] lg:w-[345px] border border-sand hover:border-ink/70 bg-midnight rounded-none overflow-hidden flex flex-col justify-between transition-colors duration-300 relative aspect-[4/5]"
          >
            <Image
              src={AUDIENCE_IMAGES[aud.id] ?? "/images/dubai-architecture-editorial.jpg"}
              alt={aud.title}
              fill
              sizes="(max-width: 640px) 285px, 345px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/45 to-midnight/20 group-hover:via-midnight/35 transition-colors duration-300"
            />

            <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] text-champagne bg-midnight/75 border border-white/[0.12] px-2.5 py-1">
                {aud.index}
              </span>
              <span className="w-9 h-9 bg-midnight/75 border border-white/[0.16] group-hover:bg-champagne group-hover:border-champagne group-hover:text-midnight text-ice flex items-center justify-center transition-colors duration-200">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 p-5 sm:p-6 mt-auto">
              <h3 className="font-serif text-2xl sm:text-3xl text-ice leading-tight">
                {aud.title}
              </h3>
              <p className="mt-2.5 text-sm text-platinum/90 leading-relaxed">
                {aud.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                <span>Explore Profile</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle sm:hidden">
        Swipe to explore all 7 profiles →
      </p>
    </div>
  );
}
