import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

interface TestimonialsSectionProps {
  items: Testimonial[];
}

export function TestimonialsSection({ items }: TestimonialsSectionProps) {
  // Never render empty social proof headings before verified client approvals arrive.
  if (items.length === 0) return null;

  return (
    <section className="bg-navy border-t border-charcoal py-24 sm:py-32">
      <Container>
        <Eyebrow className="mb-4">Client Perspectives</Eyebrow>
        <h2 className="text-section text-ice mb-12">Trusted in Confidence.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="border border-charcoal bg-midnight/60 p-8"
            >
              <p className="font-serif text-2xl text-ice leading-snug">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-silver">
                {item.attribution} · {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
