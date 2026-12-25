import type { Metadata } from "next";
import { buildPageMetadata } from "@/src/lib/metadata";
import { HOME_CONTENT } from "@/src/content/home";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";
import { FrameworkFlowDiagram } from "@/src/components/ui/FrameworkFlowDiagram";
import { FrameworkTimeline } from "@/src/components/sections/FrameworkTimeline";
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
      <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-40 pb-12 sm:pb-24 bg-midnight border-b border-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[640px] h-[460px] bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.1)_0%,_rgba(4,22,40,0)_65%)]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Process", href: "/process/" },
            ]}
          />
          <Eyebrow className="mb-4 sm:mb-5 !text-champagne/90">Methodology</Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            From Intelligence to Execution.
          </h1>
          <p className="mt-4 sm:mt-6 font-serif italic text-xl sm:text-3xl text-silver">
            Intelligence. Strategy. Execution. Impact.
          </p>
        </Container>
      </section>

      {/* 7-Step Timeline (Full on Desktop, Compact Accordion on Mobile) */}
      <section className="bg-alabaster text-ink-muted py-14 sm:py-24 lg:py-28 border-b border-sand">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Eyebrow tone="light" className="mb-3 sm:mb-4">
                The Perception Framework
              </Eyebrow>
              <h2 className="text-section text-ink">
                Seven Disciplined Stages
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
                Every mandate progresses through structured discovery, strategy,
                protection, restoration, amplification, elevation, and
                continuous monitoring.
              </p>
              <div className="hidden sm:block mt-8">
                <FrameworkFlowDiagram tone="light" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <FrameworkTimeline />
            </div>
          </div>
        </Container>
      </section>

      {/* Strategy Scenarios */}
      <section className="bg-midnight py-14 sm:py-24 lg:py-28 border-b border-charcoal">
        <Container>
          <Reveal className="max-w-3xl mb-8 sm:mb-12">
            <Eyebrow className="mb-4 !text-champagne/90">What Your Strategy Could Look Like</Eyebrow>
            <h2 className="text-section text-ice">
              Different Challenges. Tailored Solutions.
            </h2>
          </Reveal>

          <ScenarioTabs />
        </Container>
      </section>

      {/* Private Client Terms Strip */}
      <section className="bg-navy/70 py-12 sm:py-20">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6">
            <div>
              <Eyebrow className="mb-2 !text-champagne/90">Operating Standard</Eyebrow>
              <p className="font-serif text-2xl sm:text-3xl text-ice">
                {HOME_CONTENT.privateClient.headline}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-2 font-serif italic text-lg sm:text-xl text-champagne-light">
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
