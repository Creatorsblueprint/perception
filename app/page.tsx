import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/src/content/site";
import { HOME_CONTENT } from "@/src/content/home";
import { ECOSYSTEM_DIMENSIONS } from "@/src/content/services";
import { AUDIENCES } from "@/src/content/audiences";
import { FRAMEWORK_STEPS } from "@/src/content/framework";
import { TESTIMONIALS, CLIENTS, CASE_STUDIES } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { Reveal } from "@/src/components/ui/Reveal";
import { ApertureGraphic } from "@/src/components/ui/ApertureGraphic";
import { EditorialTypewriter } from "@/src/components/ui/EditorialTypewriter";
import { CountUp } from "@/src/components/ui/CountUp";
import { NetworkSignalGraphic } from "@/src/components/ui/NetworkSignalGraphic";
import { ServiceIndex } from "@/src/components/sections/ServiceIndex";
import { ClientsSection } from "@/src/components/sections/ClientsSection";
import { TestimonialsSection } from "@/src/components/sections/TestimonialsSection";
import { CaseStudiesSection } from "@/src/components/sections/CaseStudiesSection";
import { CTABanner } from "@/src/components/sections/CTABanner";

export default function HomePage() {
  const {
    hero,
    statement,
    whoWeAre,
    ecosystem,
    advantage,
    network,
    whoWeSupport,
    framework,
    privateClient,
    closingCta,
  } = HOME_CONTENT;

  return (
    <>
      {/* 01 — HERO */}
      <section className="relative min-h-[92vh] flex items-end pt-32 pb-16 sm:pb-24 overflow-hidden bg-midnight">
        <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-16 opacity-80 pointer-events-none">
          <ApertureGraphic
            size="hero"
            className="w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] lg:w-[700px] lg:h-[700px]"
          />
        </div>

        <Container wide className="relative z-10">
          <div className="max-w-4xl">
            <Eyebrow className="mb-6 !text-champagne/85">
              {hero.eyebrow}
            </Eyebrow>
            <h1 className="text-hero text-ice">
              Own Your <em className="italic text-silver">Narrative.</em>
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-platinum max-w-2xl leading-relaxed font-light">
              {hero.supporting}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <Button href="/contact/">{hero.primaryCta}</Button>
              <Button href="/services/" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>

            <div className="mt-14 pt-6 border-t border-charcoal/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                {hero.region}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                {SITE.legalName}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — REPUTATION IS POWER */}
      <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <Eyebrow className="mb-8">{statement.eyebrow}</Eyebrow>
            <EditorialTypewriter
              lines={statement.lines}
              closing={statement.closing}
              highlightLastWord
              charDelayMs={24}
              linePauseMs={220}
            />
          </div>
        </Container>
      </section>

      {/* 03 — WHO WE ARE (Warm Alabaster Light Section #1) */}
      <section className="bg-alabaster text-ink-muted border-t border-sand py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow tone="light" className="mb-5">
                  {whoWeAre.eyebrow}
                </Eyebrow>
                <h2 className="text-section text-ink">{whoWeAre.headline}</h2>
                <p className="mt-6 font-serif italic text-2xl text-ink-subtle">
                  {whoWeAre.closing}
                </p>
                <div className="mt-8">
                  <Button href="/about/" variant="ghost" tone="light">
                    About Perception
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal delay={0.1}>
                <div className="space-y-5 text-base sm:text-lg text-ink-muted leading-relaxed">
                  {whoWeAre.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="pt-4 border-t border-sand">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mb-6">
                    Core Mandate
                  </p>
                  <ul className="divide-y divide-sand border-b border-sand">
                    {whoWeAre.commitments.map((item, idx) => (
                      <li
                        key={item}
                        className="py-4 flex items-baseline gap-5"
                      >
                        <span className="font-mono text-xs text-ink-subtle">
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-2xl text-ink">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 04 — THE PERCEPTION ECOSYSTEM */}
      <section className="bg-midnight border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <Eyebrow className="mb-4">{ecosystem.eyebrow}</Eyebrow>
              <h2 className="text-section text-ice max-w-2xl">
                {ecosystem.headline}
              </h2>
            </div>
            <p className="font-serif italic text-2xl text-silver">
              {ecosystem.closing}
            </p>
          </Reveal>

          <ServiceIndex
            rows={ECOSYSTEM_DIMENSIONS.map((dim) => ({
              index: dim.index,
              title: dim.name,
              description: dim.description,
              href: `/services/${dim.serviceSlug}/`,
            }))}
          />
        </Container>
      </section>

      {/* 05 — THE PERCEPTION ADVANTAGE */}
      <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <Eyebrow className="mb-4">{advantage.eyebrow}</Eyebrow>
              <h2 className="text-section text-ice">{advantage.headline}</h2>
            </div>
            <Button href="/services/" variant="ghost">
              Explore All Services
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal">
            {advantage.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="border-r border-b border-charcoal p-8 sm:p-10 bg-navy hover:bg-slate/40 transition-colors duration-300"
              >
                <span className="font-mono text-xs text-silver tracking-[0.14em]">
                  {pillar.index}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ice mt-4 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-platinum/90 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 06 — THE POWER OF OUR NETWORK */}
      <section className="bg-midnight border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow className="mb-4">{network.eyebrow}</Eyebrow>
                <h2 className="text-section text-ice mb-6">
                  {network.headline}
                </h2>
                <p className="font-serif italic text-2xl text-silver mb-12">
                  {network.closing}
                </p>

                <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-b border-charcoal py-10">
                  {network.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ice">
                        {stat.value !== null ? (
                          <CountUp value={stat.value} suffix={stat.suffix} />
                        ) : (
                          stat.display
                        )}
                      </p>
                      <p className="mt-2 text-sm text-platinum/90 max-w-[22ch]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-silver max-w-md leading-relaxed">
                    {SITE.disclaimers.audience}
                  </p>
                  <Button href="/services/creator-network/" variant="ghost">
                    Creator Network
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <NetworkSignalGraphic />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — WHO WE CAN SUPPORT (Warm Alabaster Light Section #2) */}
      <section className="bg-alabaster text-ink-muted border-t border-sand py-24 sm:py-32 lg:py-40">
        <Container>
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <Eyebrow tone="light" className="mb-4">
                {whoWeSupport.eyebrow}
              </Eyebrow>
              <h2 className="text-section text-ink max-w-3xl">
                {whoWeSupport.headline}
              </h2>
            </div>
            <Button href="/who-we-support/" variant="ghost" tone="light">
              Who We Support
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-b border-sand">
            {AUDIENCES.map((audience) => (
              <Link
                key={audience.id}
                href={`/who-we-support/#${audience.id}`}
                className="group border-t border-sand hover:border-ink/60 py-6 flex items-baseline justify-between gap-6 transition-colors"
              >
                <div>
                  <span className="font-mono text-[11px] text-ink-subtle tracking-[0.14em] block mb-1.5">
                    {audience.index}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[26px] text-ink group-hover:text-ink-subtle transition-colors">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-1.5">
                    {audience.summary}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0 text-ink-subtle opacity-70 group-hover:opacity-100 group-hover:text-ink group-hover:translate-x-1 transition-all"
                />
              </Link>
            ))}
          </div>

          <p className="mt-10 font-serif italic text-2xl text-ink-subtle">
            {whoWeSupport.closing}
          </p>
        </Container>
      </section>

      {/* 08 — THE PERCEPTION FRAMEWORK */}
      <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <Eyebrow className="mb-4">{framework.eyebrow}</Eyebrow>
              <h2 className="text-section text-ice">{framework.headline}</h2>
            </div>
            <Button href="/process/" variant="ghost">
              View Full Framework
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal">
            {FRAMEWORK_STEPS.map((step) => (
              <div
                key={step.number}
                className="border-r border-b border-charcoal p-7 sm:p-8 bg-navy/40"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-silver mb-4">
                  {step.label}
                </p>
                <p className="text-sm sm:text-base text-platinum leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
            <Link
              href="/process/"
              className="group border-r border-b border-charcoal p-7 sm:p-8 bg-slate/25 hover:bg-slate/45 transition-colors flex flex-col justify-between"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                Strategy Scenarios
              </span>
              <span className="font-serif italic text-2xl text-ice group-hover:text-silver transition-colors mt-6 inline-flex items-center gap-2">
                <span>See how engagements are structured</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <p className="mt-10 font-serif italic text-2xl text-silver">
            {framework.closing}
          </p>
        </Container>
      </section>

      {/* Our Clients (Public Figures) & Private Client Testimonials */}
      <ClientsSection items={CLIENTS} />
      <TestimonialsSection items={TESTIMONIALS} surface="light" />
      <CaseStudiesSection items={CASE_STUDIES} />

      {/* 09 — THE PRIVATE CLIENT EXPERIENCE */}
      <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <Reveal>
            <div className="border border-charcoal bg-midnight/85 p-8 sm:p-12 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <Eyebrow className="mb-4">{privateClient.eyebrow}</Eyebrow>
                  <h2 className="text-section text-ice">
                    {privateClient.headline}
                  </h2>
                  <p className="mt-6 text-base text-platinum leading-relaxed">
                    {privateClient.intro}
                  </p>
                  <div className="mt-8 space-y-2 border-t border-charcoal pt-6">
                    {privateClient.pledges.map((pledge) => (
                      <p key={pledge} className="font-serif text-2xl text-ice">
                        {pledge}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-b border-charcoal pb-8">
                    {privateClient.highlights.map((item, idx) => (
                      <div key={item} className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs text-silver">
                          0{idx + 1}
                        </span>
                        <span className="text-base text-platinum">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <EditorialTypewriter
                      lines={[privateClient.closing]}
                      highlightLastWord={false}
                      lineClassName="font-serif italic text-xl text-silver"
                      charDelayMs={22}
                    />
                    <Button href="/contact/">{SITE.ctaLabel}</Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 10 — CLOSING CTA */}
      <CTABanner
        eyebrow={closingCta.eyebrow}
        headline={closingCta.headline}
        description={closingCta.lines.join(" ")}
        pillars={closingCta.pillars}
      />
    </>
  );
}
