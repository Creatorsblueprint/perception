"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const NODES = [
  { cx: 68, cy: 130 },
  { cx: 145, cy: 70 },
  { cx: 230, cy: 112 }, // central hub (index 2)
  { cx: 315, cy: 56 },
  { cx: 392, cy: 136 },
  { cx: 184, cy: 186 },
  { cx: 288, cy: 176 },
];

const LINKS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 5],
  [2, 5],
  [2, 6],
  [3, 6],
  [5, 6],
  [4, 6],
];

const PULSES = [
  { from: NODES[2], to: NODES[1], duration: 4.2, delay: 0 },
  { from: NODES[2], to: NODES[3], duration: 4.8, delay: 1.1 },
  { from: NODES[2], to: NODES[6], duration: 4.4, delay: 2.0 },
  { from: NODES[1], to: NODES[0], duration: 5.0, delay: 0.7 },
  { from: NODES[6], to: NODES[4], duration: 4.6, delay: 2.6 },
];

export function NetworkSignalGraphic({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const reduceMotion = useReducedMotion();
  const shouldAnimate = !reduceMotion && inView;

  return (
    <div
      ref={containerRef}
      className={`border border-charcoal bg-midnight/60 p-6 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
          Global Creator Distribution
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
          Illustrative Network Map
        </span>
      </div>

      <svg viewBox="0 0 460 230" fill="none" className="w-full h-auto">
        {/* Outer rotating orbital ring */}
        <motion.circle
          cx="230"
          cy="115"
          r="102"
          stroke="#2E3D4E"
          strokeWidth="1"
          strokeDasharray="3 6"
          style={{ transformOrigin: "230px 115px" }}
          animate={shouldAnimate ? { rotate: 360 } : undefined}
          transition={
            shouldAnimate
              ? { duration: 110, repeat: Infinity, ease: "linear" }
              : undefined
          }
        />

        <circle cx="230" cy="115" r="64" stroke="#193049" strokeWidth="1" />

        {/* Central hub expanding signal ripple */}
        {shouldAnimate && (
          <motion.circle
            cx={NODES[2].cx}
            cy={NODES[2].cy}
            r="14"
            stroke="#C5A059"
            strokeWidth="1"
            style={{ transformOrigin: `${NODES[2].cx}px ${NODES[2].cy}px` }}
            animate={{
              scale: [1, 2.5],
              opacity: [0.42, 0],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        )}

        {/* Static network edges */}
        {LINKS.map(([a, b], i) => (
          <line
            key={i}
            x1={NODES[a].cx}
            y1={NODES[a].cy}
            x2={NODES[b].cx}
            y2={NODES[b].cy}
            stroke="#2E3D4E"
            strokeWidth="1"
          />
        ))}

        {/* GPU-composited travelling signal pulses */}
        {shouldAnimate &&
          PULSES.map((pulse, i) => (
            <motion.circle
              key={`pulse-${i}`}
              cx={0}
              cy={0}
              r="2.2"
              fill="#F0F2F6"
              initial={{
                x: pulse.from.cx,
                y: pulse.from.cy,
                opacity: 0,
              }}
              animate={{
                x: [pulse.from.cx, pulse.to.cx],
                y: [pulse.from.cy, pulse.to.cy],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                duration: pulse.duration,
                delay: pulse.delay,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: "easeInOut",
              }}
            />
          ))}

        {/* Nodes with subtle staggered GPU pulse */}
        {NODES.map((node, i) => {
          const isHub = i === 2;
          return (
            <g key={i}>
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={isHub ? 6 : 4}
                fill={isHub ? "#F0F2F6" : "#94A0B0"}
                animate={
                  shouldAnimate
                    ? {
                        opacity: isHub ? [0.85, 1, 0.85] : [0.55, 1, 0.55],
                      }
                    : undefined
                }
                transition={
                  shouldAnimate
                    ? {
                        duration: 3.6,
                        delay: i * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : undefined
                }
              />
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={isHub ? 14 : 9}
                stroke="#94A0B0"
                strokeWidth="1"
                style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                animate={
                  shouldAnimate
                    ? {
                        scale: [1, 1.22, 1],
                        opacity: [0.22, 0.5, 0.22],
                      }
                    : undefined
                }
                transition={
                  shouldAnimate
                    ? {
                        duration: 4.5,
                        delay: i * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : undefined
                }
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
