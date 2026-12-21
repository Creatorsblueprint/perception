"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { Button } from "@/src/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [servicesExpanded, setServicesExpanded] = useState(false);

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
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-midnight border-t-2 border-champagne/80 flex flex-col"
        >
          {/* Top Bar */}
          <div className="h-16 sm:h-20 px-6 sm:px-10 border-b border-white/[0.08] flex items-center justify-between shrink-0">
            <Link
              href="/"
              onClick={onClose}
              aria-label="Perception — Home"
              className="flex items-center shrink-0"
            >
              <Image
                src="/logos/perception-logo-light.png"
                alt="Perception"
                width={176}
                height={59}
                className="h-7 sm:h-8 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 border border-white/15 hover:border-champagne text-ice hover:text-champagne flex items-center justify-center transition-colors rounded-none"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Middle Navigation */}
          <nav
            aria-label="Mobile primary"
            className="flex-1 overflow-y-auto px-6 sm:px-10 py-6"
          >
            <ul className="divide-y divide-white/[0.08]">
              {SITE.navLinks.map((item, idx) => {
                const isServices = item.href === "/services/";
                const active =
                  pathname === item.href || pathname.startsWith(item.href);

                return (
                  <motion.li
                    key={item.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-baseline gap-4 font-serif text-3xl sm:text-4xl transition-colors ${
                          active
                            ? "text-champagne-light"
                            : "text-ice hover:text-champagne-light"
                        }`}
                      >
                        <span className="font-mono text-[11px] tracking-[0.14em] text-champagne/80">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </Link>

                      {isServices ? (
                        <button
                          type="button"
                          onClick={() => setServicesExpanded((prev) => !prev)}
                          aria-expanded={servicesExpanded}
                          aria-label={
                            servicesExpanded
                              ? "Collapse services list"
                              : "Expand services list"
                          }
                          className="w-9 h-9 border border-white/12 hover:border-champagne/70 flex items-center justify-center text-silver hover:text-champagne transition-colors rounded-none shrink-0"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              servicesExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <ArrowUpRight
                          className="w-4 h-4 text-silver/60 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {isServices && (
                      <AnimatePresence initial={false}>
                        {servicesExpanded && (
                          <motion.div
                            initial={
                              reduceMotion ? false : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              reduceMotion
                                ? undefined
                                : { opacity: 0, height: 0 }
                            }
                            transition={{
                              duration: 0.24,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 ml-8 space-y-2.5 border-l border-white/[0.1] pl-4">
                              {SERVICES.map((service) => (
                                <li key={service.slug}>
                                  <Link
                                    href={`/services/${service.slug}/`}
                                    onClick={onClose}
                                    className="flex items-baseline justify-between gap-3 py-1 text-platinum/90 hover:text-champagne-light transition-colors"
                                  >
                                    <span className="font-serif text-lg leading-snug">
                                      {service.title}
                                    </span>
                                    <span className="font-mono text-[10px] tracking-[0.12em] text-silver shrink-0">
                                      {service.index}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                              <li className="pt-2">
                                <Link
                                  href="/services/"
                                  onClick={onClose}
                                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-champagne hover:text-ice transition-colors"
                                >
                                  <span>View All 7 Practices</span>
                                  <ArrowRight
                                    className="w-3 h-3"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.li>
                );
              })}
            </ul>

            {/* Crisis Desk Shortcut */}
            <Link
              href="/contact/?service=crisis-management&urgent=true"
              onClick={onClose}
              className="mt-6 border border-champagne/35 hover:border-champagne bg-navy/70 p-4 flex items-center justify-between gap-4 transition-colors rounded-none"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                  Urgent Matter?
                </span>
                <span className="block font-serif text-xl text-ice mt-0.5">
                  24/7 Crisis Desk
                </span>
              </div>
              <ArrowRight
                className="w-4 h-4 text-champagne shrink-0"
                aria-hidden="true"
              />
            </Link>

            {/* Direct Channels */}
            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-[0.12em]">
              <a
                href={`mailto:${SITE.email}`}
                className="text-ice hover:text-champagne transition-colors"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver hover:text-ice transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver hover:text-ice transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </nav>

          {/* Pinned Bottom CTA Bar */}
          <div className="px-6 sm:px-10 pt-4 pb-6 border-t border-white/[0.08] bg-midnight shrink-0 space-y-3">
            <Button
              href="/contact/"
              onClick={onClose}
              icon="arrow-up-right"
              className="w-full"
            >
              Book Private Consultation
            </Button>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver text-center">
              {SITE.location} · {SITE.appointmentNote}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
