"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { SITE } from "@/src/content/site";
import { Button } from "@/src/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-midnight flex flex-col justify-between px-6 py-6 sm:px-10"
        >
          <div className="flex items-center justify-between h-12">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
              Menu
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 text-ice hover:text-silver transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-8">
            <ul className="space-y-6">
              {SITE.navLinks.map((item, idx) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`block font-serif text-4xl sm:text-5xl transition-colors ${
                        active ? "text-ice" : "text-platinum hover:text-ice"
                      }`}
                    >
                      <span className="font-mono text-xs text-silver mr-4 align-middle">
                        0{idx + 1}
                      </span>
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-10 pt-6 border-t border-charcoal">
              <Link
                href="/services/crisis-management/"
                onClick={onClose}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:text-ice transition-colors"
              >
                <span>{SITE.urgentLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <div className="pt-6 border-t border-charcoal space-y-4">
            <Button
              href="/contact/"
              onClick={onClose}
              className="w-full"
            >
              {SITE.ctaLabel}
            </Button>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver text-center">
              {SITE.location} · {SITE.appointmentNote}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
