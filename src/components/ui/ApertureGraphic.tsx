"use client";

import { motion, useReducedMotion } from "motion/react";

interface ApertureGraphicProps {
  className?: string;
  size?: "hero" | "cta";
}

export function ApertureGraphic({
  className = "",
  size = "hero",
}: ApertureGraphicProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative flex items-center justify-center w-full h-full">
        <div
          className={`absolute rounded-full aperture-glow ${
            size === "hero" ? "w-[680px] h-[680px]" : "w-[560px] h-[560px]"
          }`}
        />
        <motion.svg
          viewBox="0 0 600 600"
          fill="none"
          className="w-full h-full max-w-[640px] max-h-[640px]"
          initial={reduceMotion ? false : { opacity: 0.35, scale: 1.06, rotate: -6 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer calibration ring */}
          <circle
            cx="300"
            cy="300"
            r="276"
            stroke="#2E3D4E"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          {/* Primary lens ring */}
          <circle
            cx="300"
            cy="300"
            r="230"
            stroke="#2E3D4E"
            strokeWidth="1"
          />
          {/* Secondary focal arc */}
          <circle
            cx="300"
            cy="300"
            r="182"
            stroke="#94A0B0"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="180 60 40 40"
          />
          {/* Inner precision ring */}
          <circle
            cx="300"
            cy="300"
            r="128"
            stroke="#606E7E"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Core aperture dot & crosshairs */}
          <circle
            cx="300"
            cy="300"
            r="56"
            stroke="#94A0B0"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="14"
            x2="300"
            y2="64"
            stroke="#606E7E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="536"
            x2="300"
            y2="586"
            stroke="#606E7E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="14"
            y1="300"
            x2="64"
            y2="300"
            stroke="#606E7E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="536"
            y1="300"
            x2="586"
            y2="300"
            stroke="#606E7E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </motion.svg>
      </div>
    </div>
  );
}
