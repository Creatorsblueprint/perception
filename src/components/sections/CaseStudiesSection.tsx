import type { CaseStudy } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

interface CaseStudiesSectionProps {
  items: CaseStudy[];
}

export function CaseStudiesSection({ items }: CaseStudiesSectionProps) {
  // Intentionally returns null until client-approved anonymised case studies are supplied.
  if (items.length === 0) return null;

  return (
    <section className="bg-midnight border-t border-charcoal py-24 sm:py-32">
      <Container>
        <Eyebrow className="mb-4">Selected Mandates</Eyebrow>
        <h2 className="text-section text-ice mb-12">Discreet Execution.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((study) => (
            <article
              key={study.slug}
              className="border border-charcoal bg-navy/50 p-8 space-y-4"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                {study.sector}
              </p>
              <h3 className="font-serif text-3xl text-ice">{study.title}</h3>
              <p className="text-sm text-platinum leading-relaxed">
                {study.challenge}
              </p>
              <p className="text-sm text-ice border-t border-charcoal pt-4">
                {study.outcome}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
