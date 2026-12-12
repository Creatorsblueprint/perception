import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

interface TestimonialsSectionProps {
  items: Testimonial[];
}

export function TestimonialsSection({ items }: TestimonialsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <Eyebrow className="mb-4">Results From Our Network</Eyebrow>
            <h2 className="text-section text-ice">Proof, Not Promises.</h2>
          </div>
          <p className="text-sm text-silver max-w-md leading-relaxed">
            Client identities remain strictly confidential in accordance with
            our Private Client standards.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-charcoal">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <blockquote className="h-full border-r border-b border-charcoal bg-midnight/45 p-8 sm:p-11 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <span className="font-mono text-xs text-silver tracking-[0.14em] block">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="font-serif text-2xl sm:text-[28px] text-ice leading-[1.3]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-5 border-t border-charcoal/80 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ice">
                    {item.attribution}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                    {item.role}
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
