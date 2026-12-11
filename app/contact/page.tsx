import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, ShieldCheck, AlertTriangle } from "lucide-react";
import { buildPageMetadata } from "@/src/lib/metadata";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { ContactForm } from "@/src/components/forms/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Private Consultation",
  description:
    "Initiate a confidential reputation management or strategic communications consultation with Perception in Dubai.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <section className="pt-32 sm:pt-40 pb-24 sm:pb-32 bg-midnight">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact/" },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <Eyebrow className="mb-4">Private Client Desk</Eyebrow>
              <h1 className="text-display text-ice">Begin in Confidence.</h1>
              <p className="mt-6 text-base sm:text-lg text-platinum leading-relaxed">
                Every engagement begins with a confidential initial
                consultation. Non-disclosure agreements are executed prior to
                sharing sensitive documentation.
              </p>
            </div>

            <div className="border-t border-b border-charcoal py-7 space-y-5">
              <div className="flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-silver mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-serif text-2xl text-ice hover:text-silver transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-silver mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Office
                  </p>
                  <p className="text-base text-ice">{SITE.location}</p>
                  <p className="text-xs text-silver mt-0.5">
                    {SITE.appointmentNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ShieldCheck
                  className="w-5 h-5 text-silver mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Direct Channels
                  </p>
                  <div className="flex flex-wrap gap-5 mt-1 text-sm">
                    <a
                      href={SITE.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-platinum hover:text-ice underline underline-offset-4"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={SITE.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-platinum hover:text-ice underline underline-offset-4"
                    >
                      Instagram ({SITE.social.instagramHandle})
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-charcoal bg-navy/60 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-ice">
                <AlertTriangle
                  className="w-4 h-4 text-silver"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">
                  Urgent Crisis Situation?
                </span>
              </div>
              <p className="text-sm text-platinum leading-relaxed">
                Select the time-sensitive option in the inquiry form or review
                our{" "}
                <Link
                  href="/services/crisis-management/"
                  className="text-ice underline underline-offset-4 hover:text-silver"
                >
                  Crisis Management capabilities
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-charcoal bg-navy/60 p-10 text-sm font-mono uppercase tracking-[0.14em] text-silver">
                  Loading confidential inquiry form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
