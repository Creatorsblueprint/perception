import type { Metadata } from "next";
import Image from "next/image";
import { buildPageMetadata } from "@/src/lib/metadata";
import { SERVICES, ECOSYSTEM_DIMENSIONS } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";
import { ServiceIndex } from "@/src/components/sections/ServiceIndex";
import { CTABanner } from "@/src/components/sections/CTABanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Reputation & Communications Services",
  description:
    "Explore Perception's seven advisory services spanning protection, crisis response, digital reputation, media outreach, creator amplification, personal positioning, and private advisory.",
  path: "/services/",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-40 pb-14 sm:pb-24 bg-midnight border-b border-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[640px] h-[460px] bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.1)_0%,_rgba(4,22,40,0)_65%)]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services/" },
            ]}
          />
          <Eyebrow className="mb-4 sm:mb-5 !text-champagne/90">Advisory Capabilities</Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            Every Reputation. A Different Strategy.
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-platinum max-w-2xl leading-relaxed">
            Our work spans seven specialised practices designed to safeguard,
            restore, and elevate public standing—individually or as an integrated
            private mandate.
          </p>
        </Container>
      </section>

      <section className="bg-navy/60 py-10 sm:py-16 border-b border-charcoal">
        <Container>
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            <figure className="border border-charcoal bg-midnight overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/editorial-media-studio.jpg"
                  alt="Private executive media and interview studio"
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-3 sm:px-5 py-2 sm:py-3 border-t border-charcoal font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-silver">
                Media &amp; Executive Positioning
              </figcaption>
            </figure>

            <figure className="border border-charcoal bg-midnight overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/private-advisory-lounge.jpg"
                  alt="Private executive consultation suite in Dubai"
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-3 sm:px-5 py-2 sm:py-3 border-t border-charcoal font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-silver">
                Confidential Private Advisory
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 sm:py-24 lg:py-28 border-b border-charcoal">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <Eyebrow className="mb-3 !text-champagne/90">01 — Advisory Index</Eyebrow>
              <h2 className="text-section text-ice">Seven Practice Areas</h2>
            </div>
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-silver">
              Select a discipline for full scope &amp; FAQs
            </p>
          </div>

          <ServiceIndex
            rows={SERVICES.map((service) => ({
              index: service.index,
              title: service.title,
              description: service.shortDescription,
              href: `/services/${service.slug}/`,
              tag: service.ecosystemLabel,
            }))}
          />
        </Container>
      </section>

      <section className="bg-midnight py-14 sm:py-24 lg:py-28 border-b border-charcoal">
        <Container>
          <Eyebrow className="mb-4 !text-champagne/90">02 — The Ecosystem Map</Eyebrow>
          <h2 className="text-section text-ice mb-8 sm:mb-12">
            Seven Dimensions of Reputation Management.
          </h2>
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 pb-3 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-0 sm:border-t sm:border-l sm:border-charcoal">
            {ECOSYSTEM_DIMENSIONS.map((dim) => (
              <div
                key={dim.name}
                className="w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start border border-charcoal sm:border-t-0 sm:border-l-0 p-5 sm:p-7 flex flex-col justify-between bg-navy/30"
              >
                <div>
                  <span className="font-mono text-xs text-champagne/85">
                    {dim.index}
                  </span>
                  <h3 className="font-serif text-2xl text-ice mt-3 mb-2">
                    {dim.name}
                  </h3>
                  <p className="text-sm text-platinum/90 leading-relaxed">
                    {dim.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    href={`/services/${dim.serviceSlug}/`}
                    variant="ghost"
                    icon="arrow-up-right"
                  >
                    View Practice
                  </Button>
                </div>
              </div>
            ))}
            <div className="w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start border border-charcoal sm:border-t-0 sm:border-l-0 p-5 sm:p-7 flex flex-col justify-between bg-slate/20">
              <div>
                <span className="font-mono text-xs text-champagne/85">DISCREET</span>
                <h3 className="font-serif text-2xl text-ice mt-3 mb-2">
                  Not sure where to begin?
                </h3>
                <p className="text-sm text-platinum/90 leading-relaxed">
                  Every engagement begins with a confidential consultation to
                  assess your circumstances and objectives.
                </p>
              </div>
              <div className="mt-6">
                <Button href="/contact/" variant="ghost" icon="arrow-up-right">
                  Speak With Us
                </Button>
              </div>
            </div>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-silver sm:hidden">
            Swipe to explore all 7 dimensions →
          </p>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
