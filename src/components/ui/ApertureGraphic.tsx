"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface ApertureGraphicProps {
  className?: string;
  size?: "hero" | "cta";
}

export function ApertureGraphic({
  className = "",
  size = "hero",
}: ApertureGraphicProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const reduceMotion = useReducedMotion();
  const shouldAnimate = !reduceMotion && inView;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative flex items-center justify-center w-full h-full">
        <motion.div
          className={`absolute rounded-full aperture-glow will-change-transform ${
            size === "hero" ? "w-[680px] h-[680px]" : "w-[560px] h-[560px]"
          }`}
          animate={shouldAnimate ? { opacity: [0.65, 1, 0.65] } : undefined}
          transition={
            shouldAnimate
              ? { duration: 12, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
        />

        <motion.svg
          viewBox="0 0 600 600"
          fill="none"
          className="w-full h-full max-w-[640px] max-h-[640px] will-change-transform"
          initial={reduceMotion ? false : { opacity: 0.35, scale: 1.04 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer calibration ring — slow perpetual clockwise drift */}
          <motion.circle
            cx="300"
            cy="300"
            r="276"
            stroke="#2E3D4E"
            strokeWidth="1"
            strokeDasharray="3 8"
            style={{ transformOrigin: "300px 300px" }}
            animate={shouldAnimate ? { rotate: 360 } : undefined}
            transition={
              shouldAnimate
                ? { duration: 96, repeat: Infinity, ease: "linear" }
                : undefined
            }
          />

          {/* Primary lens ring */}
          <circle
            cx="300"
            cy="300"
            r="230"
            stroke="#2E3D4E"
            strokeWidth="1"
          />

          {/* Secondary focal arc — counter-clockwise sweep + subtle champagne focus breathe */}
          <motion.circle
            cx="300"
            cy="300"
            r="182"
            stroke="#C5A059"
            strokeOpacity="0.34"
            strokeWidth="1"
            strokeDasharray="180 60 40 40"
            style={{ transformOrigin: "300px 300px" }}
            animate={
              shouldAnimate
                ? {
                    rotate: -360,
                    scale: [1, 1.028, 0.985, 1],
                  }
                : undefined
            }
            transition={
              shouldAnimate
                ? {
                    rotate: { duration: 68, repeat: Infinity, ease: "linear" },
                    scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
                  }
                : undefined
            }
          />

          {/* Inner precision ring — GPU opacity & scale focal pull */}
          <motion.circle
            cx="300"
            cy="300"
            r="128"
            stroke="#606E7E"
            strokeWidth="1"
            style={{ transformOrigin: "300px 300px" }}
            animate={
              shouldAnimate
                ? {
                    scale: [1, 0.955, 1.02, 1],
                    opacity: [0.3, 0.65, 0.3],
                  }
                : undefined
            }
            transition={
              shouldAnimate
                ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
          />

          {/* Core aperture ring — subtle champagne focus lock */}
          <motion.circle
            cx="300"
            cy="300"
            r="56"
            stroke="#C5A059"
            strokeWidth="1"
            style={{ transformOrigin: "300px 300px" }}
            animate={
              shouldAnimate
                ? {
                    scale: [1, 1.1, 1],
                    opacity: [0.22, 0.52, 0.22],
                  }
                : undefined
            }
            transition={
              shouldAnimate
                ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
          />

          {/* Crosshair ticks */}
          <motion.g
            stroke="#606E7E"
            strokeWidth="1"
            animate={shouldAnimate ? { opacity: [0.3, 0.72, 0.3] } : undefined}
            transition={
              shouldAnimate
                ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
          >
            <line x1="300" y1="14" x2="300" y2="64" />
            <line x1="300" y1="536" x2="300" y2="586" />
            <line x1="14" y1="300" x2="64" y2="300" />
            <line x1="536" y1="300" x2="586" y2="300" />
          </motion.g>
        </motion.svg>
      </div>
    </div>
  );
}
