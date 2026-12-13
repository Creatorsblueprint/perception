import Image from "next/image";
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
import { EditorialAccordion } from "@/src/components/ui/EditorialAccordion";
import { MobileDisclosure } from "@/src/components/ui/MobileDisclosure";
import { CountUp } from "@/src/components/ui/CountUp";
import { NetworkSignalGraphic } from "@/src/components/ui/NetworkSignalGraphic";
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

      {/* 03 — WHO WE ARE (Warm Alabaster Light Section #1 + Architectural Photography) */}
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

                <figure className="mt-10 border border-sand overflow-hidden">
                  <div className="relative aspect-[4/5] bg-navy">
                    <Image
                      src="/images/dubai-architecture-editorial.jpg"
                      alt="Contemporary Dubai limestone and glass tower at twilight"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 bg-stone/70 border-t border-sand font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    Dubai · Strategic Advisory Practice
                  </figcaption>
                </figure>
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

              <Reveal delay={0.14}>
                <div className="pt-4 border-t border-sand">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mb-4">
                    Core Mandate
                  </p>
                  <MobileDisclosure
                    tone="light"
                    label={`View Core Mandate (${whoWeAre.commitments.length})`}
                  >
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
                  </MobileDisclosure>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 04 — THE PERCEPTION ECOSYSTEM (Interactive Progressive Disclosure) */}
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

          <EditorialAccordion
            tone="dark"
            idPrefix="ecosystem"
            defaultOpenId={ECOSYSTEM_DIMENSIONS[0].index}
            items={ECOSYSTEM_DIMENSIONS.map((dim) => ({
              id: dim.index,
              index: dim.index,
              title: dim.name,
              description: dim.description,
              href: `/services/${dim.serviceSlug}/`,
              ctaLabel: "Explore Practice",
            }))}
          />
        </Container>
      </section>

      {/* 05 — THE PERCEPTION ADVANTAGE */}
      <section className="bg-navy border-t border-charcoal py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
            <Reveal className="lg:col-span-6">
              <Eyebrow className="mb-4">{advantage.eyebrow}</Eyebrow>
              <h2 className="text-section text-ice">{advantage.headline}</h2>
              <div className="mt-6">
                <Button href="/services/" variant="ghost">
                  Explore All Services
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] border border-charcoal overflow-hidden bg-midnight">
                <Image
                  src="/images/strategy-intelligence-desk.jpg"
                  alt="Minimalist executive strategy desk overlooking the skyline at twilight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent"
                />
              </div>
            </Reveal>
          </div>

          {/* Desktop 2x3 architectural grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal">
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

          {/* Mobile progressive accordion */}
          <div className="md:hidden">
            <EditorialAccordion
              tone="dark"
              idPrefix="advantage-mobile"
              defaultOpenId="01"
              items={advantage.pillars.map((pillar) => ({
                id: pillar.index,
                index: pillar.index,
                title: pillar.title,
                description: pillar.description,
              }))}
            />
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

      {/* 07 — WHO WE CAN SUPPORT (Warm Alabaster Light Section #2 + Interactive Accordion) */}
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

          <EditorialAccordion
            tone="light"
            columns={2}
            idPrefix="audiences"
            defaultOpenId={AUDIENCES[0].id}
            items={AUDIENCES.map((audience) => ({
              id: audience.id,
              index: audience.index,
              title: audience.title,
              description: audience.summary,
              href: `/who-we-support/#${audience.id}`,
              ctaLabel: "View Profile & Practices",
            }))}
          />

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

          {/* Desktop 4-column grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal">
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

          {/* Mobile accordion */}
          <div className="md:hidden">
            <EditorialAccordion
              tone="dark"
              idPrefix="framework-mobile"
              defaultOpenId="01"
              items={FRAMEWORK_STEPS.map((step) => ({
                id: step.number,
                index: step.number,
                title:
                  step.phase.charAt(0) + step.phase.slice(1).toLowerCase(),
                description: step.description,
                href: "/process/",
                ctaLabel: "View Full Framework",
              }))}
            />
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
            <div className="border border-charcoal bg-midnight/85 overflow-hidden">
              <div className="relative h-52 sm:h-68 lg:h-80 border-b border-charcoal overflow-hidden">
                <Image
                  src="/images/private-advisory-lounge.jpg"
                  alt="Private executive consultation lounge overlooking the Dubai skyline at twilight"
                  fill
                  sizes="(max-width: 1360px) 100vw, 1360px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/35 to-transparent"
                />
                <p className="absolute bottom-5 left-6 sm:left-12 font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                  Private Consultation Suite · Dubai
                </p>
              </div>

              <div className="p-8 sm:p-12 lg:p-16">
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
                    <MobileDisclosure
                      tone="dark"
                      label={`View Private Client Standards (${privateClient.highlights.length})`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-b border-charcoal pb-8">
                        {privateClient.highlights.map((item, idx) => (
                          <div key={item} className="flex items-baseline gap-3.5">
                            <span className="font-mono text-xs text-silver">
                              0{idx + 1}
                            </span>
                            <span className="text-base text-platinum">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </MobileDisclosure>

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
