import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { TESTIMONIALS, CLIENTS, CASE_STUDIES } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { ApertureGraphic } from "@/src/components/ui/ApertureGraphic";
import { ParallaxImage } from "@/src/components/ui/ParallaxImage";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { Reveal } from "@/src/components/ui/Reveal";
import { ParallaxHero } from "@/src/components/home/ParallaxHero";
import { ScrollManifesto } from "@/src/components/home/ScrollManifesto";
import { CapabilitiesStage } from "@/src/components/home/CapabilitiesStage";
import { NetworkBento } from "@/src/components/home/NetworkBento";
import { AudiencePills } from "@/src/components/home/AudiencePills";
import { ParallaxTestimonials } from "@/src/components/home/ParallaxTestimonials";
import { ClientsSection } from "@/src/components/sections/ClientsSection";
import { CaseStudiesSection } from "@/src/components/sections/CaseStudiesSection";

export default function HomePage() {
  return (
    <>
      {/* 01 — MULTI-PLANE PARALLAX HERO */}
      <ParallaxHero />

      {/* 02 — STICKY SCROLLYTELLING MANIFESTO (Deep Navy) */}
      <ScrollManifesto />

      {/* 03 — INTERACTIVE CAPABILITIES STAGE (Warm Alabaster) */}
      <CapabilitiesStage />

      {/* 04 — NETWORK & MEDIA SPOTLIGHT BENTO GRID (Midnight Blue) */}
      <NetworkBento />

      {/* 05 — AUDIENCE TRIAGE & PUBLIC COLLABORATIONS (Warm Alabaster) */}
      <section className="bg-alabaster text-ink-muted border-t border-sand py-28 sm:py-36 lg:py-44">
        <Container>
          <AudiencePills />
          <ClientsSection items={CLIENTS} surface="light" embedded />
        </Container>
      </section>

      {/* 06 — PARALLAX TESTIMONIALS SPOTLIGHT (All 4 Visible, Deep Navy) */}
      <ParallaxTestimonials items={TESTIMONIALS} />

      {/* Optional Case Studies — stays hidden until client supplies verified mandates */}
      <CaseStudiesSection items={CASE_STUDIES} />

      {/* 07 — PRIVATE OFFICE FINALE & INVITATION (Midnight Blue) */}
      <section className="relative overflow-hidden bg-midnight border-t border-charcoal py-28 sm:py-36 lg:py-44">
        <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
          <ApertureGraphic
            size="cta"
            className="w-[460px] h-[460px] sm:w-[600px] sm:h-[600px]"
          />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <SpotlightCard className="border border-charcoal bg-navy/75 backdrop-blur-sm">
              <div className="relative h-56 sm:h-72 border-b border-charcoal overflow-hidden">
                <ParallaxImage
                  src="/images/private-advisory-lounge.jpg"
                  alt="Private executive consultation lounge in Dubai"
                  sizes="(max-width: 1360px) 100vw, 1360px"
                  className="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-5 left-6 right-6 sm:left-12 sm:right-12 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne">
                    Private Office · {SITE.location}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    {SITE.appointmentNote}
                  </span>
                </div>
              </div>

              <div className="p-8 sm:p-12 lg:p-16 text-center">
                <Eyebrow className="mb-5">06 / Discretion Is Not Optional</Eyebrow>
                <h2 className="text-display text-ice max-w-3xl mx-auto">
                  Own Your Narrative.
                </h2>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-serif italic text-xl sm:text-2xl text-silver">
                  <span>No standardised packages.</span>
                  <span>Signed non-disclosure agreements.</span>
                  <span>Zero compromise on privacy.</span>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
                  <Button href="/contact/">{SITE.ctaLabel}</Button>
                  <Button href={`mailto:${SITE.email}`} variant="ghost" external>
                    {SITE.email}
                  </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-charcoal flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-[0.12em]">
                  <Link
                    href="/about/"
                    className="text-silver hover:text-ice transition-colors"
                  >
                    Private Client Experience
                  </Link>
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
              </div>
            </SpotlightCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
