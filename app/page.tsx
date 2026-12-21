import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { TESTIMONIALS, CLIENTS, CASE_STUDIES } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { Reveal } from "@/src/components/ui/Reveal";
import { ModernArchitecturalHero } from "@/src/components/home/ModernArchitecturalHero";
import { ScrollManifesto } from "@/src/components/home/ScrollManifesto";
import { AudienceCarouselCards } from "@/src/components/home/AudienceCarouselCards";
import { ClientsSection } from "@/src/components/sections/ClientsSection";
import { VisualBento } from "@/src/components/home/VisualBento";
import { ParallaxTestimonials } from "@/src/components/home/ParallaxTestimonials";
import { CaseStudiesSection } from "@/src/components/sections/CaseStudiesSection";

export default function HomePage() {
  return (
    <>
      {/* HERO — Modernized Dark-Luxury Architecture + Focus Mask + Redacted Brief Cards */}
      <ModernArchitecturalHero />

      {/* 01 — STICKY SCROLLYTELLING MANIFESTO (Deep Navy) */}
      <ScrollManifesto />

      {/* 02 — WHO WE SUPPORT (Horizontal Editorial Cards) & PUBLIC COLLABORATIONS (Warm Alabaster) */}
      <section className="bg-alabaster text-ink-muted border-t border-sand py-20 sm:py-28 lg:py-36">
        <Container>
          <AudienceCarouselCards />
          <ClientsSection items={CLIENTS} surface="light" embedded />
        </Container>
      </section>

      {/* 03 — CAPABILITIES & REACH (Sharp Architectural Bento, Midnight Blue) */}
      <VisualBento />

      {/* 04 — PRIVATE CLIENT FEEDBACK (Warm Alabaster, All 4 Visible with Parallax) */}
      <ParallaxTestimonials items={TESTIMONIALS} />

      {/* Optional Case Studies — hidden until client supplies verified mandates */}
      <CaseStudiesSection items={CASE_STUDIES} />

      {/* 05 — PRIVATE CONSULTATIONS INVITATION FINALE (Midnight Blue) */}
      <section className="relative overflow-hidden bg-midnight border-t border-charcoal py-20 sm:py-28 lg:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.08)_0%,_rgba(4,22,40,0)_62%)]"
        />

        <Container className="relative z-10">
          <Reveal>
            <SpotlightCard className="border border-charcoal bg-navy/70 rounded-none p-7 sm:p-16 lg:p-20 text-center">
              <div className="flex justify-center mb-8">
                <Image
                  src="/logos/perception-by-cb-light.png"
                  alt="Perception by CreatorsBlueprint"
                  width={220}
                  height={73}
                  className="h-9 sm:h-10 w-auto opacity-95"
                />
              </div>

              <Eyebrow className="mb-5 !text-champagne/90">
                05 / Private Consultations by Appointment
              </Eyebrow>

              <h2 className="text-display text-ice max-w-3xl mx-auto">
                Own Your <em className="italic text-champagne-light">Narrative.</em>
              </h2>

              <p className="mt-6 text-base sm:text-lg text-platinum/90 max-w-lg mx-auto leading-relaxed font-light">
                Signed NDAs. Zero standardised packages. Complete discretion from
                your first conversation.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button href="/contact/" icon="arrow-up-right" className="w-full sm:w-auto">
                  Book Private Consultation
                </Button>
                <Button
                  href={`mailto:${SITE.email}`}
                  variant="secondary"
                  external
                  className="w-full sm:w-auto"
                >
                  {SITE.email}
                </Button>
              </div>

              <div className="mt-10 pt-6 border-t border-charcoal flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-[0.12em]">
                <span className="text-silver">{SITE.location}</span>
                <span className="text-steel" aria-hidden="true">
                  ·
                </span>
                <Link
                  href="/contact/?service=crisis-management&urgent=true"
                  className="inline-flex items-center gap-1.5 text-champagne hover:text-ice transition-colors"
                >
                  <span>Urgent Crisis Response</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
