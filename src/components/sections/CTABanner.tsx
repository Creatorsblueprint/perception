import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { Reveal } from "@/src/components/ui/Reveal";

interface CTABannerProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
  pillars?: readonly string[];
}

export function CTABanner({
  eyebrow = "Private Consultations by Appointment",
  headline = "Own Your Narrative.",
  description = "Every engagement begins with a confidential conversation tailored to your circumstances, privacy requirements, and long-term objectives.",
  ctaHref = "/contact/",
  ctaLabel = "Book Private Consultation",
  pillars,
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-midnight border-t border-charcoal py-20 sm:py-28 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.08)_0%,_rgba(4,22,40,0)_62%)]"
      />

      <Container className="relative z-10">
        <Reveal>
          <SpotlightCard className="border border-charcoal bg-navy/70 rounded-none p-7 sm:p-14 lg:p-20 text-center">
            <Eyebrow className="mb-5 !text-champagne/90">{eyebrow}</Eyebrow>

            <h2 className="text-display text-ice max-w-3xl mx-auto">
              {headline}
            </h2>

            <p className="mt-6 text-base sm:text-lg text-platinum/90 max-w-xl mx-auto leading-relaxed font-light">
              {description}
            </p>

            {pillars && pillars.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-serif italic text-xl sm:text-2xl text-champagne-light">
                {pillars.map((pillar) => (
                  <span key={pillar}>{pillar}</span>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={ctaHref}
                icon="arrow-up-right"
                className="w-full sm:w-auto"
              >
                {ctaLabel}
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

            <div className="mt-10 pt-6 border-t border-charcoal flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em]">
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
  );
}
