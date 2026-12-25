import type { Metadata } from "next";
import { buildPageMetadata } from "@/src/lib/metadata";
import { AUDIENCES } from "@/src/content/audiences";
import { getServiceBySlug } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { CTABanner } from "@/src/components/sections/CTABanner";
import { WhoWeSupportShowcase } from "@/src/components/sections/WhoWeSupportShowcase";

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
  const resolvedAudiences = AUDIENCES.map((aud) => ({
    id: aud.id,
    index: aud.index,
    title: aud.title,
    summary: aud.summary,
    focusAreas: aud.focusAreas,
    image: AUDIENCE_IMAGES[aud.id] ?? "/images/dubai-architecture-editorial.jpg",
    recommendedServices: aud.recommendedServices
      .map((slug) => {
        const service = getServiceBySlug(slug);
        return service ? { slug: service.slug, title: service.title } : null;
      })
      .filter((item): item is { slug: string; title: string } => Boolean(item)),
  }));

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
              { label: "Who We Support", href: "/who-we-support/" },
            ]}
          />
          <Eyebrow className="mb-4 sm:mb-5 !text-champagne/90">
            Clientele &amp; Profiles
          </Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            For Those Whose Names Carry Weight.
          </h1>
          <p className="mt-4 sm:mt-6 font-serif italic text-xl sm:text-3xl text-silver">
            Every reputation is personal. Every engagement is bespoke.
          </p>
        </Container>
      </section>

      <section className="bg-alabaster text-ink-muted py-12 sm:py-24 lg:py-28">
        <Container>
          <WhoWeSupportShowcase items={resolvedAudiences} />
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
