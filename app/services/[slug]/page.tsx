import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, AlertTriangle } from "lucide-react";
import {
  SERVICES,
  REGIONAL_PUBLICATIONS,
  getServiceBySlug,
} from "@/src/content/services";
import { HOME_CONTENT } from "@/src/content/home";
import { SITE } from "@/src/content/site";
import { buildPageMetadata } from "@/src/lib/metadata";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { Reveal } from "@/src/components/ui/Reveal";
import { CountUp } from "@/src/components/ui/CountUp";
import { NetworkSignalGraphic } from "@/src/components/ui/NetworkSignalGraphic";
import { SearchReputationMock } from "@/src/components/ui/SearchReputationMock";
import { SentimentTrajectoryChart } from "@/src/components/ui/SentimentTrajectoryChart";
import { PositioningMatrixDiagram } from "@/src/components/ui/PositioningMatrixDiagram";
import { FAQAccordion } from "@/src/components/sections/FAQAccordion";
import { CTABanner } from "@/src/components/sections/CTABanner";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      {/* Service Hero */}
      <section className="pt-32 sm:pt-40 pb-20 sm:pb-24 bg-midnight border-b border-charcoal">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services/" },
              { label: service.title, href: `/services/${service.slug}/` },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <Eyebrow className="mb-4">
                {service.index} · {service.ecosystemLabel}
              </Eyebrow>
              <h1 className="text-display text-ice">{service.headline}</h1>
              <p className="mt-6 text-lg sm:text-xl text-platinum max-w-2xl leading-relaxed">
                {service.intro}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button href={`/contact/?service=${service.slug}`}>
                Discuss {service.title}
              </Button>
            </div>
          </div>

          {service.slug === "crisis-management" && (
            <div className="mt-12 border border-silver/50 bg-navy/80 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <AlertTriangle
                  className="w-5 h-5 text-ice shrink-0 mt-0.5 sm:mt-0"
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-base text-ice">
                  Active situation requiring immediate coordination? Flag your
                  inquiry as time-sensitive.
                </p>
              </div>
              <Button
                href="/contact/?service=crisis-management&urgent=true"
                variant="secondary"
                className="shrink-0"
              >
                Urgent Consultation
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Service-specific visual / editorial bands */}
      {service.slug === "digital-reputation" && (
        <section className="bg-navy py-16 sm:py-20 border-b border-charcoal">
          <Container>
            <SearchReputationMock />
          </Container>
        </section>
      )}

      {service.slug === "creator-network" && (
        <section className="bg-navy py-16 sm:py-24 border-b border-charcoal">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 grid grid-cols-2 gap-8">
                {HOME_CONTENT.network.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-t border-charcoal pt-6"
                  >
                    <p className="font-serif text-4xl sm:text-5xl text-ice">
                      {stat.value !== null ? (
                        <CountUp value={stat.value} suffix={stat.suffix} />
                      ) : (
                        stat.display
                      )}
                    </p>
                    <p className="mt-2 text-sm text-platinum">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-5">
                <NetworkSignalGraphic />
              </div>
            </div>
          </Container>
        </section>
      )}

      {service.slug === "media-communications" && (
        <section className="bg-navy py-16 sm:py-20 border-b border-charcoal">
          <Container>
            <div className="relative aspect-[16/9] max-h-[420px] w-full border border-charcoal overflow-hidden bg-midnight mb-12">
              <Image
                src="/images/editorial-media-studio.jpg"
                alt="Executive interview and editorial broadcast studio"
                fill
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover"
              />
            </div>

            <Eyebrow className="mb-4">Regional Editorial Focus</Eyebrow>
            <h2 className="font-serif text-3xl text-ice mb-8">
              Potential Regional Media Opportunities
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal">
              {REGIONAL_PUBLICATIONS.map((pub) => (
                <div
                  key={pub}
                  className="border-r border-b border-charcoal p-6 sm:p-8 bg-midnight/50"
                >
                  <p className="font-serif text-2xl text-ice">{pub}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-silver">
              {SITE.disclaimers.publications}
            </p>
          </Container>
        </section>
      )}

      {service.slug === "private-advisory" && (
        <section className="bg-navy py-14 sm:py-16 border-b border-charcoal">
          <Container>
            <div className="relative aspect-[16/9] max-h-[440px] w-full border border-charcoal overflow-hidden bg-midnight">
              <Image
                src="/images/private-advisory-lounge.jpg"
                alt="Private client consultation lounge in Dubai"
                fill
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover"
              />
            </div>
          </Container>
        </section>
      )}

      {(service.slug === "crisis-management" ||
        service.slug === "protection-restoration") && (
        <section className="bg-navy py-14 sm:py-16 border-b border-charcoal">
          <Container>
            <SentimentTrajectoryChart
              mode={
                service.slug === "crisis-management"
                  ? "crisis"
                  : "restoration"
              }
            />
          </Container>
        </section>
      )}

      {service.slug === "public-image" && (
        <section className="bg-navy py-14 sm:py-16 border-b border-charcoal">
          <Container>
            <PositioningMatrixDiagram />
          </Container>
        </section>
      )}

      {/* Problem + Who Needs It */}
      <section className="bg-navy/50 py-20 sm:py-28 border-b border-charcoal">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow className="mb-4">The Challenge</Eyebrow>
                <h2 className="text-section text-ice mb-6">Why It Matters</h2>
                <p className="text-base sm:text-lg text-platinum leading-relaxed">
                  {service.problem}
                </p>
                {service.closingLine && (
                  <p className="mt-6 font-serif italic text-2xl text-silver">
                    {service.closingLine}
                  </p>
                )}
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <Eyebrow className="mb-4">Who Needs This</Eyebrow>
                <h2 className="text-section text-ice mb-6">Ideal Profiles</h2>
                <ul className="divide-y divide-charcoal border-t border-b border-charcoal">
                  {service.audiences.map((aud) => (
                    <li key={aud} className="py-4 font-serif text-2xl text-ice">
                      {aud}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Deliverables (Warm Alabaster Editorial Band) */}
      <section className="bg-alabaster text-ink-muted py-20 sm:py-28 border-b border-sand">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Eyebrow tone="light" className="mb-4">
                Scope of Execution
              </Eyebrow>
              <h2 className="text-section text-ink">What We Deliver</h2>
              <p className="mt-4 text-sm text-ink-muted leading-relaxed">
                Every mandate is tailored around your exact objectives, legal
                framework, and privacy requirements.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-sand border-t border-b border-sand">
                {service.deliverables.map((item, idx) => (
                  <li key={item} className="py-5 flex items-baseline gap-5">
                    <span className="font-mono text-xs text-ink-subtle">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-2xl sm:text-[26px] text-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Approach + What to Expect */}
      <section className="bg-navy py-20 sm:py-28 border-b border-charcoal">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-4">Framework Alignment</Eyebrow>
              <h2 className="text-section text-ice mb-6">Our Approach</h2>
              <div className="space-y-3">
                {service.frameworkSteps.map((step) => (
                  <div
                    key={step}
                    className="border border-charcoal bg-midnight/60 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ice"
                  >
                    {step}
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button href="/process/" variant="ghost">
                  Explore The 7-Step Framework
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow className="mb-4">Private Client Standards</Eyebrow>
              <h2 className="text-section text-ice mb-6">What to Expect</h2>
              <ul className="divide-y divide-charcoal border-t border-b border-charcoal">
                {service.expectations.map((item, idx) => (
                  <li key={item} className="py-5 flex items-baseline gap-5">
                    <span className="font-mono text-xs text-silver">
                      0{idx + 1}
                    </span>
                    <span className="text-base sm:text-lg text-platinum">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-midnight py-20 sm:py-28 border-b border-charcoal">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow className="mb-4">Advisory Questions</Eyebrow>
            <h2 className="text-section text-ice mb-10">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={service.faqs} idPrefix={service.slug} />

            {service.disclaimer && (
              <p className="mt-8 border-l-2 border-charcoal pl-4 text-xs text-silver leading-relaxed">
                {service.disclaimer}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="bg-navy/70 py-16 sm:py-20 border-b border-charcoal">
          <Container>
            <Eyebrow className="mb-4">Complementary Practices</Eyebrow>
            <h2 className="font-serif text-3xl text-ice mb-8">
              Related Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}/`}
                  className="group border border-charcoal hover:border-silver/70 bg-midnight/60 p-8 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-silver">
                      {rel.index} · {rel.ecosystemLabel}
                    </span>
                    <h3 className="font-serif text-3xl text-ice group-hover:text-silver transition-colors mt-3">
                      {rel.title}
                    </h3>
                    <p className="mt-3 text-sm text-platinum/90 leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ice">
                    <span>Explore Practice</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTABanner
        eyebrow={service.ecosystemLabel}
        headline={`Discuss ${service.title} in Confidence.`}
        ctaHref={`/contact/?service=${service.slug}`}
      />
    </>
  );
}
