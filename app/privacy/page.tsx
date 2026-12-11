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
    <section className="pt-32 sm:pt-40 pb-24 sm:pb-32 bg-midnight">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy/" },
          ]}
        />
        <div className="max-w-3xl">
          <Eyebrow className="mb-4">{PRIVACY_CONTENT.eyebrow}</Eyebrow>
          <h1 className="text-display text-ice">{PRIVACY_CONTENT.title}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-silver">
            Last Updated: {PRIVACY_CONTENT.lastUpdated}
          </p>
          <p className="mt-8 text-lg text-platinum leading-relaxed">
            {PRIVACY_CONTENT.intro}
          </p>

          <div className="mt-12 space-y-10 border-t border-charcoal pt-10">
            {PRIVACY_CONTENT.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-serif text-3xl text-ice">
                  {section.heading}
                </h2>
                <p className="text-base text-platinum leading-relaxed">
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
