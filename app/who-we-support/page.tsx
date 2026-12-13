import type { Metadata } from "next";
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

export default function WhoWeSupportPage() {
  return (
    <>
      <section className="pt-32 sm:pt-40 pb-20 sm:pb-24 bg-midnight border-b border-charcoal">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Who We Support", href: "/who-we-support/" },
            ]}
          />
          <Eyebrow className="mb-5">Clientele & Profiles</Eyebrow>
          <h1 className="text-display text-ice max-w-4xl">
            For Those Whose Names Carry Weight.
          </h1>
          <p className="mt-6 font-serif italic text-2xl sm:text-3xl text-silver">
            Every reputation is personal. Every engagement is bespoke.
          </p>
        </Container>
      </section>

      <section className="bg-alabaster text-ink-muted py-20 sm:py-28">
        <Container>
          <div className="divide-y divide-sand border-t border-b border-sand">
            {AUDIENCES.map((audience) => (
              <article
                key={audience.id}
                id={audience.id}
                className="py-12 sm:py-16 scroll-mt-28"
              >
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
                        {audience.index}
                      </span>
                      <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-3">
                        {audience.title}
                      </h2>
                      <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                        {audience.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-7 space-y-6">
                      <ul className="space-y-3">
                        {audience.focusAreas.map((focus) => (
                          <li
                            key={focus}
                            className="flex items-baseline gap-3.5 text-base text-ink-muted"
                          >
                            <span className="text-ink-subtle font-mono text-xs">
                              —
                            </span>
                            <span>{focus}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-sand flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle mr-2">
                          Typical Practices:
                        </span>
                        {audience.recommendedServices.map((slug) => {
                          const service = getServiceBySlug(slug);
                          if (!service) return null;
                          return (
                            <Link
                              key={slug}
                              href={`/services/${slug}/`}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink border border-sand px-3 py-1.5 hover:border-ink hover:bg-stone/70 transition-colors"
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
