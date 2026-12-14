import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { TESTIMONIALS, CLIENTS, CASE_STUDIES } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { ApertureGraphic } from "@/src/components/ui/ApertureGraphic";
import { Reveal } from "@/src/components/ui/Reveal";
import { ParallaxHero } from "@/src/components/home/ParallaxHero";
import { CapabilitiesStage } from "@/src/components/home/CapabilitiesStage";
import { NetworkBento } from "@/src/components/home/NetworkBento";
import { AudiencePills } from "@/src/components/home/AudiencePills";
import { TestimonialCarousel } from "@/src/components/home/TestimonialCarousel";
import { ClientsSection } from "@/src/components/sections/ClientsSection";
import { CaseStudiesSection } from "@/src/components/sections/CaseStudiesSection";

export default function HomePage() {
  return (
    <>
      {/* 01 — PARALLAX HERO */}
      <ParallaxHero />

      {/* 02 — INTERACTIVE CAPABILITIES STAGE (Warm Alabaster) */}
      <CapabilitiesStage />

      {/* 03 — NETWORK & MEDIA BENTO GRID (Midnight Blue) */}
      <NetworkBento />

      {/* 04 — AUDIENCE TRIAGE & PUBLIC COLLABORATIONS (Warm Alabaster) */}
      <section className="bg-alabaster text-ink-muted border-t border-sand py-28 sm:py-36 lg:py-44">
        <Container>
          <AudiencePills />
          <ClientsSection items={CLIENTS} surface="light" embedded />
        </Container>
      </section>

      {/* 05 — CONFIDENTIAL TESTIMONIAL CAROUSEL (Deep Navy) */}
      <TestimonialCarousel items={TESTIMONIALS} />

      {/* Optional Case Studies — stays hidden until client supplies verified mandates */}
      <CaseStudiesSection items={CASE_STUDIES} />

      {/* 06 — PRIVATE OFFICE FINALE & INVITATION (Midnight Blue) */}
      <section className="relative overflow-hidden bg-midnight border-t border-charcoal py-28 sm:py-36 lg:py-44">
        <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
          <ApertureGraphic
            size="cta"
            className="w-[460px] h-[460px] sm:w-[600px] sm:h-[600px]"
          />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <div className="border border-charcoal bg-navy/75 backdrop-blur-sm overflow-hidden">
              <div className="relative h-48 sm:h-64 border-b border-charcoal overflow-hidden">
                <Image
                  src="/images/private-advisory-lounge.jpg"
                  alt="Private executive consultation lounge in Dubai"
                  fill
                  sizes="(max-width: 1360px) 100vw, 1360px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 sm:left-12 sm:right-12 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne">
                    Private Office · {SITE.location}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    {SITE.appointmentNote}
                  </span>
                </div>
              </div>

              <div className="p-8 sm:p-12 lg:p-16 text-center">
                <Eyebrow className="mb-5">05 / Discretion Is Not Optional</Eyebrow>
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
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
