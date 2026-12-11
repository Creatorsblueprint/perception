import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { ApertureGraphic } from "@/src/components/ui/ApertureGraphic";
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
  eyebrow = "Private Consultation",
  headline = "Own Your Narrative.",
  description = "Every engagement begins with a confidential conversation tailored to your circumstances, privacy requirements, and long-term objectives.",
  ctaHref = "/contact/",
  ctaLabel = SITE.ctaLabel,
  pillars,
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-midnight border-t border-charcoal py-24 sm:py-32 lg:py-40">
      <div className="absolute inset-0 flex items-center justify-center opacity-50 pointer-events-none">
        <ApertureGraphic size="cta" className="w-[460px] h-[460px] sm:w-[580px] sm:h-[580px]" />
      </div>

      <Container className="relative z-10 text-center">
        <Reveal>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <h2 className="text-display text-ice max-w-4xl mx-auto">
            {headline}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-platinum max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          {pillars && pillars.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-serif italic text-xl sm:text-2xl text-ice">
              {pillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button href={ctaHref}>{ctaLabel}</Button>
            <Button href={`mailto:${SITE.email}`} variant="ghost" external>
              {SITE.email}
            </Button>
          </div>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
            {SITE.appointmentNote} · {SITE.location}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
