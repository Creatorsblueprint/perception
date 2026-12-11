import type { Metadata } from "next";
import { buildPageMetadata } from "@/src/lib/metadata";
import { TERMS_CONTENT } from "@/src/content/legal";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of use and advisory disclaimers for perception.ae.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <section className="pt-32 sm:pt-40 pb-24 sm:pb-32 bg-midnight">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms of Use", href: "/terms/" },
          ]}
        />
        <div className="max-w-3xl">
          <Eyebrow className="mb-4">{TERMS_CONTENT.eyebrow}</Eyebrow>
          <h1 className="text-display text-ice">{TERMS_CONTENT.title}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-silver">
            Last Updated: {TERMS_CONTENT.lastUpdated}
          </p>
          <p className="mt-8 text-lg text-platinum leading-relaxed">
            {TERMS_CONTENT.intro}
          </p>

          <div className="mt-12 space-y-10 border-t border-charcoal pt-10">
            {TERMS_CONTENT.sections.map((section) => (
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
