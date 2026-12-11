import type { Metadata } from "next";
import { buildPageMetadata } from "@/src/lib/metadata";
import { FRAMEWORK_STEPS } from "@/src/content/framework";
import { HOME_CONTENT } from "@/src/content/home";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";
import { ScenarioTabs } from "@/src/components/sections/ScenarioTabs";
import { CTABanner } from "@/src/components/sections/CTABanner";

export const metadata: Metadata = buildPageMetadata({
  title: "The Perception Framework & Process",
  description:
    "From intelligence to execution: explore Perception's seven-stage methodology and how tailored strategies are structured for different client scenarios.",
  path: "/process/",
});

export default function ProcessPage() {
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-20 sm:pb-24 bg-midnight border-b border-charcoal">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Process", href: "/process/" },
            ]}
          />
          <Eyebrow className="mb-5">Methodology</Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            From Intelligence to Execution.
          </h1>
          <p className="mt-6 font-serif italic text-2xl sm:text-3xl text-silver">
            Intelligence. Strategy. Execution. Impact.
          </p>
        </Container>
      </section>

      {/* Vertical 7-step timeline */}
      <section className="bg-navy py-20 sm:py-28 border-b border-charcoal">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Eyebrow className="mb-4">The Perception Framework</Eyebrow>
              <h2 className="text-section text-ice">
                Seven Disciplined Stages
              </h2>
              <p className="mt-4 text-base text-platinum leading-relaxed">
                Every mandate progresses through structured discovery, strategy,
                protection, restoration, amplification, elevation, and
                continuous monitoring.
              </p>
            </div>

            <div className="lg:col-span-8 relative pl-8 sm:pl-12 border-l border-charcoal space-y-12">
              {FRAMEWORK_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.04}>
                  <div className="relative pb-10 border-b border-charcoal/70 last:border-b-0 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[37px] sm:-left-[53px] top-1.5 w-2.5 h-2.5 bg-silver border border-midnight"
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-silver mb-2">
                      {step.label}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-ice mb-3">
                      {step.phase.charAt(0) + step.phase.slice(1).toLowerCase()}
                    </h3>
                    <p className="text-base sm:text-lg text-platinum leading-relaxed max-w-2xl">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Strategy Scenarios */}
      <section className="bg-midnight py-20 sm:py-28 border-b border-charcoal">
        <Container>
          <Reveal className="max-w-3xl mb-12">
            <Eyebrow className="mb-4">What Your Strategy Could Look Like</Eyebrow>
            <h2 className="text-section text-ice">
              Different Challenges. Tailored Solutions.
            </h2>
          </Reveal>

          <ScenarioTabs />
        </Container>
      </section>

      {/* Private Client Terms Strip */}
      <section className="bg-navy/70 py-16 sm:py-20">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <Eyebrow className="mb-2">Operating Standard</Eyebrow>
              <p className="font-serif text-3xl text-ice">
                {HOME_CONTENT.privateClient.headline}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 font-serif italic text-xl text-silver">
              {HOME_CONTENT.privateClient.pledges.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
