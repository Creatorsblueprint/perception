"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Button } from "@/src/components/ui/Button";
import { MobileMenu } from "@/src/components/layout/MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled || servicesOpen
            ? "bg-midnight/92 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent border-b border-white/[0.06]"
        }`}
      >
        <Container wide>
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link
              href="/"
              aria-label="Perception — Home"
              onClick={(e) => {
                setServicesOpen(false);
                setMobileOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  const reduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches;
                  window.scrollTo({
                    top: 0,
                    behavior: reduced ? "auto" : "smooth",
                  });
                }
              }}
              className="flex items-center shrink-0 focus-visible:outline-ice"
            >
              <Image
                src="/logos/perception-logo-light.png"
                alt="Perception"
                width={176}
                height={59}
                priority
                className="h-7 sm:h-9 w-auto"
              />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-9"
            >
              {SITE.navLinks.map((item) => {
                const isServices = item.href === "/services/";
                const active =
                  pathname === item.href || pathname.startsWith(item.href);

                if (isServices) {
                  return (
                    <div
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={item.href}
                          className={`font-sans text-xs uppercase tracking-[0.14em] transition-colors py-2 ${
                            active
                              ? "text-ice"
                              : "text-platinum hover:text-ice"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={servicesOpen}
                          aria-label="Toggle services menu"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          className="p-1 text-silver hover:text-ice transition-colors"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {servicesOpen && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]">
                          <div className="bg-navy border border-charcoal shadow-[0_24px_80px_rgba(0,0,0,0.5)] p-6">
                            <div className="flex items-center justify-between pb-3 mb-4 border-b border-charcoal">
                              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne">
                                Seven Dimensions of Advisory
                              </span>
                              <Link
                                href="/services/"
                                onClick={() => setServicesOpen(false)}
                                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ice hover:text-champagne transition-colors"
                              >
                                View All →
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}/`}
                                  onClick={() => setServicesOpen(false)}
                                  className="group py-2.5 border-b border-charcoal/50 hover:border-champagne/60 transition-colors"
                                >
                                  <div className="flex items-baseline justify-between gap-2">
                                    <span className="font-serif text-lg text-ice group-hover:text-champagne-light transition-colors">
                                      {service.title}
                                    </span>
                                    <span className="font-mono text-[10px] text-silver">
                                      {service.index}
                                    </span>
                                  </div>
                                  <p className="text-xs text-platinum/80 line-clamp-1 mt-0.5">
                                    {service.ecosystemLabel}
                                  </p>
                                </Link>
                              ))}
                            </div>

                            <div className="mt-4 pt-4 border-t border-charcoal flex items-center justify-between">
                              <span className="font-mono text-[11px] text-silver">
                                Facing an immediate reputational situation?
                              </span>
                              <Link
                                href="/contact/?service=crisis-management&urgent=true"
                                onClick={() => setServicesOpen(false)}
                                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne hover:text-ice transition-colors"
                              >
                                <span>Crisis Desk</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-sans text-xs uppercase tracking-[0.14em] transition-colors py-2 ${
                      active ? "text-ice" : "text-platinum hover:text-ice"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden lg:block">
                <Button
                  href="/contact/"
                  variant="outline-champagne"
                  icon="arrow-up-right"
                >
                  Book Private Consultation
                </Button>
              </div>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-10 h-10 border border-white/15 hover:border-champagne/70 bg-midnight/50 flex items-center justify-center text-ice hover:text-champagne transition-colors rounded-none"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
