import type { Metadata } from "next";
import { buildPageMetadata } from "@/src/lib/metadata";
import { PRIVACY_CONTENT } from "@/src/content/legal";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy and confidentiality standards for perception.ae.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-40 pb-16 sm:pb-28 bg-midnight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[640px] h-[460px] bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.08)_0%,_rgba(4,22,40,0)_65%)]"
      />
      <Container className="relative z-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy/" },
          ]}
        />
        <div className="max-w-3xl">
          <Eyebrow className="mb-4 !text-champagne/90">{PRIVACY_CONTENT.eyebrow}</Eyebrow>
          <h1 className="text-display text-ice">{PRIVACY_CONTENT.title}</h1>
          <p className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-silver">
            Last Updated: {PRIVACY_CONTENT.lastUpdated}
          </p>
          <p className="mt-6 sm:mt-8 text-base sm:text-lg text-platinum leading-relaxed">
            {PRIVACY_CONTENT.intro}
          </p>

          <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-10 border-t border-charcoal pt-8 sm:pt-10">
            {PRIVACY_CONTENT.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-ice">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-platinum leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
