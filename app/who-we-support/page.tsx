import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/src/lib/metadata";
import { AUDIENCES } from "@/src/content/audiences";
import { getServiceBySlug } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";
import { CTABanner } from "@/src/components/sections/CTABanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Who We Support",
  description:
    "Perception supports entrepreneurs, actors, high-net-worth individuals, CEOs, family offices, public figures, and corporations whose reputations carry weight.",
  path: "/who-we-support/",
});

const AUDIENCE_IMAGES: Record<string, string> = {
  "entrepreneurs-founders": "/images/audience-entrepreneurs.jpg",
  "actors-celebrities": "/images/audience-actors.jpg",
  "hnw-uhnw": "/images/audience-hnw.jpg",
  "ceos-business-leaders": "/images/audience-ceos.jpg",
  "family-offices": "/images/audience-family-offices.jpg",
  "public-figures-creators": "/images/audience-creators.jpg",
  "corporations-organisations": "/images/audience-corporations.jpg",
};

export default function WhoWeSupportPage() {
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
              { label: "Who We Support", href: "/who-we-support/" },
            ]}
          />
          <Eyebrow className="mb-4 sm:mb-5 !text-champagne/90">
            Clientele &amp; Profiles
          </Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            For Those Whose Names Carry Weight.
          </h1>
          <p className="mt-5 sm:mt-6 font-serif italic text-xl sm:text-3xl text-silver">
            Every reputation is personal. Every engagement is bespoke.
          </p>
        </Container>
      </section>

      <section className="bg-alabaster text-ink-muted py-14 sm:py-24 lg:py-28">
        <Container>
          {/* Horizontally Scrollable Quick-Jump Anchor Bar */}
          <nav
            aria-label="Client profile quick links"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-sand"
          >
            {AUDIENCES.map((aud) => (
              <a
                key={aud.id}
                href={`#${aud.id}`}
                className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 border border-sand bg-stone/50 hover:border-ink hover:bg-midnight hover:text-ice text-ink font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-colors rounded-none whitespace-nowrap"
              >
                <span className="text-ink-subtle">{aud.index}</span>
                <span>{aud.title}</span>
              </a>
            ))}
          </nav>

          <div className="divide-y divide-sand border-b border-sand">
            {AUDIENCES.map((audience) => (
              <article
                key={audience.id}
                id={audience.id}
                className="py-10 sm:py-16 scroll-mt-24 sm:scroll-mt-28"
              >
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[16/10] border border-sand overflow-hidden bg-midnight mb-5 sm:mb-6">
                        <Image
                          src={
                            AUDIENCE_IMAGES[audience.id] ??
                            "/images/dubai-architecture-editorial.jpg"
                          }
                          alt={audience.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-champagne bg-midnight/85 border border-white/[0.12] px-2.5 py-1">
                          {audience.index}
                        </span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl text-ink">
                        {audience.title}
                      </h2>
                      <p className="mt-3 sm:mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                        {audience.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-7 lg:pt-2 space-y-6">
                      <ul className="space-y-3 sm:space-y-4">
                        {audience.focusAreas.map((focus) => (
                          <li
                            key={focus}
                            className="flex items-baseline gap-3.5 text-sm sm:text-base text-ink-muted pb-3 border-b border-sand/60 last:border-b-0 last:pb-0"
                          >
                            <span className="text-ink-subtle font-mono text-xs shrink-0">
                              —
                            </span>
                            <span>{focus}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-sand flex flex-wrap items-center gap-2.5 sm:gap-3">
                        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink-subtle mr-1">
                          Typical Practices:
                        </span>
                        {audience.recommendedServices.map((slug) => {
                          const service = getServiceBySlug(slug);
                          if (!service) return null;
                          return (
                            <Link
                              key={slug}
                              href={`/services/${slug}/`}
                              className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-ink border border-sand bg-stone/40 px-3 py-1.5 hover:border-ink hover:bg-midnight hover:text-ice transition-colors rounded-none"
                            >
                              <span>{service.title}</span>
                              <ArrowRight
                                className="w-3 h-3"
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
