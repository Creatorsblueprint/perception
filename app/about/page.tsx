import type { Metadata } from "next";
import Image from "next/image";
import { buildPageMetadata } from "@/src/lib/metadata";
import { ABOUT_CONTENT } from "@/src/content/about";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";
import { CTABanner } from "@/src/components/sections/CTABanner";

export const metadata: Metadata = buildPageMetadata({
  title: "About Perception",
  description:
    "Perception is a Dubai based reputation management and strategic communications agency by CreatorsBlueprint—strategic by design, discreet by principle.",
  path: "/about/",
});

export default function AboutPage() {
  const {
    eyebrow,
    headline,
    subheadline,
    narrative,
    whatWeDo,
    approach,
    privateClientExperience,
    creatorsBlueprint,
  } = ABOUT_CONTENT;

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-40 pb-14 sm:pb-24 bg-midnight border-b border-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[640px] h-[460px] bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.1)_0%,_rgba(4,22,40,0)_65%)]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about/" },
            ]}
          />
          <Eyebrow className="mb-4 sm:mb-5 !text-champagne/90">{eyebrow}</Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">{headline}</h1>
          <p className="mt-5 sm:mt-6 font-serif italic text-xl sm:text-3xl text-silver">
            {subheadline}
          </p>
        </Container>
      </section>

      {/* Sticky Narrative (Warm Alabaster Editorial Band) */}
      <section className="bg-alabaster text-ink-muted py-14 sm:py-24 lg:py-32 border-b border-sand">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Eyebrow tone="light" className="mb-3 sm:mb-4">
                Practice Overview
              </Eyebrow>
              <h2 className="text-section text-ink">
                Built for names that carry weight.
              </h2>
              <p className="mt-4 sm:mt-5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink-subtle">
                {SITE.regionLine}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5 sm:space-y-8 text-base sm:text-lg text-ink-muted leading-relaxed">
              <div className="relative aspect-[16/10] border border-sand overflow-hidden bg-navy">
                <Image
                  src="/images/dubai-architecture-editorial.jpg"
                  alt="Dubai architectural skyline at twilight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
              {narrative.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* What We Can Do + Lawful Approach */}
      <section className="bg-midnight py-14 sm:py-24 lg:py-32 border-b border-charcoal">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow className="mb-4 !text-champagne/90">{whatWeDo.eyebrow}</Eyebrow>
                <h2 className="text-section text-ice mb-6 sm:mb-8">
                  Strategic Scope
                </h2>
                <ul className="divide-y divide-charcoal border-t border-b border-charcoal">
                  {whatWeDo.items.map((item, idx) => (
                    <li key={item} className="py-3 sm:py-4 flex items-baseline gap-4">
                      <span className="font-mono text-xs text-champagne/85">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm sm:text-base text-platinum">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <Reveal delay={0.1}>
                <div className="border border-charcoal bg-navy/60 p-5 sm:p-8 lg:p-10 rounded-none">
                  <Eyebrow className="mb-4 !text-champagne/90">{approach.eyebrow}</Eyebrow>
                  <h2 className="font-serif text-2xl sm:text-4xl text-ice mb-5 sm:mb-6">
                    {approach.headline}
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-platinum leading-relaxed">
                    {approach.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="border border-charcoal bg-navy/40 p-5 sm:p-8 lg:p-10 mt-6 sm:mt-8 rounded-none">
                  <Eyebrow className="mb-4 !text-champagne/90">{creatorsBlueprint.eyebrow}</Eyebrow>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ice mb-4">
                    {creatorsBlueprint.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-platinum leading-relaxed">
                    {creatorsBlueprint.body}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Full 10-point Private Client Experience */}
      <section className="bg-navy py-14 sm:py-24 lg:py-32">
        <Container>
          <Reveal className="max-w-3xl mb-8 sm:mb-14">
            <Eyebrow className="mb-3 sm:mb-4 !text-champagne/90">{privateClientExperience.eyebrow}</Eyebrow>
            <h2 className="text-section text-ice">
              {privateClientExperience.headline}
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-platinum leading-relaxed">
              {privateClientExperience.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-2 border-t border-l border-charcoal">
            {privateClientExperience.items.map((item, idx) => (
              <div
                key={item}
                className="border-r border-b border-charcoal p-3.5 sm:p-8 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4 bg-midnight/40"
              >
                <span className="font-mono text-[10px] sm:text-xs text-champagne/85">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-base sm:text-2xl leading-snug text-ice">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-charcoal pt-8">
            <div className="flex flex-wrap gap-x-8 gap-y-2 font-serif text-2xl text-ice">
              {privateClientExperience.pledges.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
            <p className="font-serif italic text-xl text-silver">
              {privateClientExperience.closing}
            </p>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
