"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface SentimentTrajectoryChartProps {
  mode?: "crisis" | "restoration";
  className?: string;
}

const PHASES = [
  { label: "01 Assessment", x: 115 },
  { label: "02 Intervention", x: 280 },
  { label: "03 Stabilisation", x: 465 },
  { label: "04 Long-Term Authority", x: 650 },
] as const;

export function SentimentTrajectoryChart({
  mode = "crisis",
  className = "",
}: SentimentTrajectoryChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  const title =
    mode === "crisis"
      ? "Coordinated Response vs. Unmanaged Escalation"
      : "Lawful Restoration & Long-Term Credibility Trajectory";

  // Coordinated Perception path (sharp containment + steady recovery above baseline)
  const coordinatedPath =
    "M 60 112 C 110 114, 130 165, 190 162 C 255 158, 300 118, 385 96 C 480 72, 575 56, 700 44";

  // Unmanaged drift path (prolonged volatility below baseline)
  const unmanagedPath =
    "M 60 112 C 115 118, 150 185, 225 196 C 310 208, 410 188, 520 198 C 600 205, 655 192, 700 186";

  return (
    <div
      ref={ref}
      className={`border border-charcoal bg-navy/65 p-6 sm:p-8 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 mb-6 border-b border-charcoal">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
            Strategic Trajectory
          </p>
          <p className="font-serif text-2xl sm:text-[26px] text-ice mt-1">
            {title}
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel self-start sm:self-center">
          Illustrative Model
        </span>
      </div>

      <svg
        viewBox="0 0 740 250"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label={title}
      >
        {/* Horizontal reference lines */}
        <line x1="60" y1="50" x2="700" y2="50" stroke="#2E3D4E" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="60" y1="112" x2="700" y2="112" stroke="#606E7E" strokeOpacity="0.6" strokeDasharray="4 4" strokeWidth="1" />
        <line x1="60" y1="175" x2="700" y2="175" stroke="#2E3D4E" strokeOpacity="0.5" strokeWidth="1" />

        {/* Baseline label */}
        <text x="64" y="104" fill="#94A0B0" fontSize="9.5" fontFamily="monospace" letterSpacing="0.1em">
          PRE-EVENT BASELINE
        </text>

        {/* Vertical phase guides */}
        {PHASES.map((phase) => (
          <g key={phase.label}>
            <line
              x1={phase.x}
              y1="36"
              x2={phase.x}
              y2="212"
              stroke="#2E3D4E"
              strokeWidth="1"
            />
            <text
              x={phase.x}
              y="234"
              textAnchor="middle"
              fill="#94A0B0"
              fontSize="9.5"
              fontFamily="monospace"
              letterSpacing="0.08em"
            >
              {phase.label}
            </text>
          </g>
        ))}

        {/* Unmanaged curve */}
        <path
          d={unmanagedPath}
          stroke="#606E7E"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          fill="none"
        />

        {/* Coordinated Perception Strategy curve */}
        <motion.path
          d={coordinatedPath}
          stroke="#C5A059"
          strokeWidth="2.2"
          fill="none"
          initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={
            reduceMotion || inView ? { pathLength: 1 } : { pathLength: 0 }
          }
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Key endpoints */}
        <circle cx="60" cy="112" r="4" fill="#F0F2F6" />
        <circle cx="700" cy="44" r="5" fill="#C5A059" />
        <circle cx="700" cy="44" r="11" stroke="#C5A059" strokeOpacity="0.35" strokeWidth="1" />
      </svg>

      <div className="mt-6 pt-4 border-t border-charcoal flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-6">
          <span className="inline-flex items-center gap-2 text-ice">
            <span className="w-5 h-[2px] bg-champagne inline-block" />
            <span>Coordinated Perception Strategy</span>
          </span>
          <span className="inline-flex items-center gap-2 text-silver">
            <span className="w-5 h-0 border-t border-dashed border-steel inline-block" />
            <span>Unmanaged Narrative Drift</span>
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.12em] text-steel">
          Qualitative Comparison · Outcomes Vary by Mandate
        </span>
      </div>
    </div>
  );
}
