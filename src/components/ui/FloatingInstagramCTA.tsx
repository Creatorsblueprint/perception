"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/src/content/site";

export function FloatingInstagramCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={SITE.social.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="DM Perception on Instagram"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-none bg-midnight/90 backdrop-blur-md border border-champagne/65 hover:border-champagne hover:bg-navy text-ice shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-colors duration-200"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-champagne shrink-0"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em]">
        <span className="sm:hidden">DM Us</span>
        <span className="hidden sm:inline">DM Us on Instagram</span>
      </span>
      <ArrowUpRight
        className="w-3.5 h-3.5 text-silver group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
        aria-hidden="true"
      />
    </motion.a>
  );
}
