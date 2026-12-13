import type { Testimonial } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

interface TestimonialsSectionProps {
  items: Testimonial[];
  surface?: "dark" | "light";
}

export function TestimonialsSection({
  items,
  surface = "light",
}: TestimonialsSectionProps) {
  if (items.length === 0) return null;

  const isLight = surface === "light";

  return (
    <section
      className={`py-24 sm:py-32 lg:py-40 border-t ${
        isLight
          ? "bg-alabaster border-sand text-ink-muted"
          : "bg-navy border-charcoal text-platinum"
      }`}
    >
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <Eyebrow tone={isLight ? "light" : "dark"} className="mb-4">
              Results From Our Network
            </Eyebrow>
            <h2
              className={`text-section ${isLight ? "text-ink" : "text-ice"}`}
            >
              Proof, Not Promises.
            </h2>
          </div>
          <p
            className={`text-sm max-w-md leading-relaxed ${
              isLight ? "text-ink-subtle" : "text-silver"
            }`}
          >
            Client identities remain strictly confidential in accordance with
            our Private Client standards.
          </p>
        </Reveal>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 border-t border-l ${
            isLight ? "border-sand" : "border-charcoal"
          }`}
        >
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <blockquote
                className={`h-full border-r border-b p-8 sm:p-11 flex flex-col justify-between gap-8 transition-colors duration-300 ${
                  isLight
                    ? "border-sand bg-stone/45 hover:bg-stone/80"
                    : "border-charcoal bg-midnight/45"
                }`}
              >
                <div className="space-y-5">
                  <span
                    className={`font-mono text-xs tracking-[0.14em] block ${
                      isLight ? "text-ink-subtle" : "text-silver"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p
                    className={`font-serif text-2xl sm:text-[28px] leading-[1.3] ${
                      isLight ? "text-ink" : "text-ice"
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer
                  className={`pt-5 border-t flex items-center justify-between gap-4 ${
                    isLight ? "border-sand" : "border-charcoal/80"
                  }`}
                >
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.14em] ${
                      isLight ? "text-ink" : "text-ice"
                    }`}
                  >
                    {item.attribution}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                      isLight ? "text-ink-subtle" : "text-silver"
                    }`}
                  >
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
