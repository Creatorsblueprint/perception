"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface MobileDisclosureProps {
  label: string;
  children: ReactNode;
  tone?: "dark" | "light";
  defaultOpenMobile?: boolean;
}

export function MobileDisclosure({
  label,
  children,
  tone = "dark",
  defaultOpenMobile = false,
}: MobileDisclosureProps) {
  const [open, setOpen] = useState(defaultOpenMobile);
  const isLight = tone === "light";

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`md:hidden w-full py-4 px-4 border flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
          isLight
            ? "border-sand bg-stone/50 text-ink hover:border-ink/60"
            : "border-charcoal bg-midnight/60 text-ice hover:border-silver/60"
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          } ${isLight ? "text-ink-subtle" : "text-champagne"}`}
        />
      </button>

      <div className={`${open ? "block mt-4" : "hidden"} md:block`}>
        {children}
      </div>
    </div>
  );
}
