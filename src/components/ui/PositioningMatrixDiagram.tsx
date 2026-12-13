"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function PositioningMatrixDiagram({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className={`border border-charcoal bg-navy/65 p-6 sm:p-8 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 mb-6 border-b border-charcoal">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
            Positioning Architecture
          </p>
          <p className="font-serif text-2xl sm:text-[26px] text-ice mt-1">
            Balancing Public Visibility With Institutional Credibility
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel self-start sm:self-center">
          Illustrative Model
        </span>
      </div>

      <svg
        viewBox="0 0 680 280"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Positioning matrix plotting institutional credibility against public visibility"
      >
        {/* Quadrant frame */}
        <rect x="80" y="24" width="540" height="216" stroke="#2E3D4E" strokeWidth="1" />

        {/* Target upper-right quadrant highlight */}
        <rect
          x="350"
          y="24"
          width="270"
          height="108"
          fill="#193049"
          fillOpacity="0.35"
        />

        {/* Center axes */}
        <line x1="350" y1="24" x2="350" y2="240" stroke="#2E3D4E" strokeWidth="1" />
        <line x1="80" y1="132" x2="620" y2="132" stroke="#2E3D4E" strokeWidth="1" />

        {/* Axis titles */}
        <text
          x="350"
          y="264"
          textAnchor="middle"
          fill="#94A0B0"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="0.14em"
        >
          PUBLIC VISIBILITY →
        </text>
        <text
          x="32"
          y="132"
          textAnchor="middle"
          fill="#94A0B0"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="0.14em"
          transform="rotate(-90 32 132)"
        >
          INSTITUTIONAL CREDIBILITY →
        </text>

        {/* Quadrant labels */}
        <text x="215" y="74" textAnchor="middle" fill="#606E7E" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">
          QUIET SUBSTANCE
        </text>
        <text x="215" y="92" textAnchor="middle" fill="#606E7E" fontSize="9.5" fontFamily="sans-serif">
          Strong track record, under-represented digitally
        </text>

        <text x="215" y="182" textAnchor="middle" fill="#606E7E" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">
          UNSHAPED FOOTPRINT
        </text>
        <text x="485" y="182" textAnchor="middle" fill="#606E7E" fontSize="10" fontFamily="monospace" letterSpacing="0.1em">
          UNANCHORED EXPOSURE
        </text>
        <text x="485" y="200" textAnchor="middle" fill="#606E7E" fontSize="9.5" fontFamily="sans-serif">
          High volume without narrative control
        </text>

        {/* Target quadrant */}
        <text x="485" y="64" textAnchor="middle" fill="#C5A059" fontSize="10.5" fontFamily="monospace" letterSpacing="0.14em">
          OWNED AUTHORITY
        </text>
        <text x="485" y="84" textAnchor="middle" fill="#F0F2F6" fontSize="10" fontFamily="sans-serif">
          Credible leadership aligned with strategic visibility
        </text>

        {/* Transition vector */}
        <motion.path
          d="M 215 170 Q 340 130 515 74"
          stroke="#C5A059"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          fill="none"
          initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={
            reduceMotion || inView ? { pathLength: 1 } : { pathLength: 0 }
          }
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        <circle cx="215" cy="170" r="4" fill="#606E7E" />
        <circle cx="515" cy="74" r="5" fill="#C5A059" />
        <circle cx="515" cy="74" r="13" stroke="#C5A059" strokeOpacity="0.4" strokeWidth="1" />
      </svg>
    </div>
  );
}
