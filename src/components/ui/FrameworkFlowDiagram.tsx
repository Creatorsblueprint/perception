"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface FrameworkFlowDiagramProps {
  tone?: "dark" | "light";
  className?: string;
}

const STAGES = [
  { num: "01", label: "DISCOVER", x: 52, y: 54 },
  { num: "02", label: "STRATEGISE", x: 180, y: 54 },
  { num: "03", label: "PROTECT", x: 52, y: 122 },
  { num: "04", label: "RESTORE", x: 180, y: 122 },
  { num: "05", label: "AMPLIFY", x: 52, y: 190 },
  { num: "06", label: "ELEVATE", x: 180, y: 190 },
  { num: "07", label: "MONITOR", x: 116, y: 262 },
] as const;

export function FrameworkFlowDiagram({
  tone = "light",
  className = "",
}: FrameworkFlowDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const isLight = tone === "light";

  const borderColor = isLight ? "#D8D1C5" : "#2E3D4E";
  const textColor = isLight ? "#041628" : "#F0F2F6";
  const mutedColor = isLight ? "#4E6073" : "#94A0B0";
  const cardBg = isLight ? "#EDE8DF" : "#041628";

  // Continuous serpentine flow path through all 7 stages + return feedback loop
  const flowPath =
    "M 112 54 L 180 54 L 240 54 L 240 88 L 52 88 L 52 122 L 180 122 L 240 122 L 240 156 L 52 156 L 52 190 L 180 190 L 180 226 L 116 226 L 116 262";

  const returnLoopPath = "M 56 262 L 18 262 L 18 54 L 52 54";

  return (
    <div
      ref={ref}
      className={`border p-5 sm:p-6 ${
        isLight
          ? "border-sand bg-stone/45"
          : "border-charcoal bg-midnight/60"
      } ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
            isLight ? "text-ink-subtle" : "text-silver"
          }`}
        >
          Lifecycle Architecture
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
            isLight ? "text-ink-subtle" : "text-steel"
          }`}
        >
          Continuous Loop
        </span>
      </div>

      <svg viewBox="0 0 264 304" fill="none" className="w-full h-auto">
        {/* Base connector path */}
        <path
          d={flowPath}
          stroke={borderColor}
          strokeWidth="1"
          fill="none"
        />

        {/* Animated champagne signal trace */}
        <motion.path
          d={flowPath}
          stroke="#C5A059"
          strokeWidth="1.25"
          fill="none"
          initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={
            reduceMotion || inView ? { pathLength: 1 } : { pathLength: 0 }
          }
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Feedback return loop (07 Monitor -> 01 Discover) */}
        <path
          d={returnLoopPath}
          stroke={mutedColor}
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="3 4"
          fill="none"
        />
        <polygon
          points="46,50 54,54 46,58"
          fill="#C5A059"
        />

        {/* Stage Nodes */}
        {STAGES.map((stage, i) => {
          const w = 104;
          const h = 34;
          const boxX = stage.x - w / 2 + 24;
          const boxY = stage.y - h / 2;
          const isTerminal = i === 0 || i === STAGES.length - 1;

          return (
            <g key={stage.num}>
              <rect
                x={boxX}
                y={boxY}
                width={w}
                height={h}
                fill={cardBg}
                stroke={isTerminal ? "#C5A059" : borderColor}
                strokeWidth="1"
              />
              <text
                x={boxX + 10}
                y={stage.y + 3.5}
                fill="#C5A059"
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="0.08em"
              >
                {stage.num}
              </text>
              <text
                x={boxX + 30}
                y={stage.y + 3.5}
                fill={textColor}
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="0.1em"
              >
                {stage.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
