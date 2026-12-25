import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  MapPin,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { buildPageMetadata } from "@/src/lib/metadata";
import { SITE } from "@/src/content/site";
import { Container } from "@/src/components/layout/Container";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { ContactForm } from "@/src/components/forms/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Private Consultation",
  description:
    "Initiate a confidential reputation management or strategic communications consultation with Perception in Dubai.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-midnight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[680px] h-[520px] bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.1)_0%,_rgba(4,22,40,0)_65%)]"
      />

      <Container className="relative z-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact/" },
          ]}
        />

        <div className="max-w-2xl mb-6 sm:mb-10">
          <Eyebrow className="mb-3 !text-champagne/90">
            Private Client Desk
          </Eyebrow>
          <h1 className="text-display text-ice">
            Begin in <em className="italic text-champagne-light">Confidence.</em>
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-platinum/90 leading-relaxed">
            Every engagement begins confidentially, with NDAs executed before
            sensitive details are shared.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Column — First on Mobile for Minimal Scroll */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <Suspense
              fallback={
                <div className="border border-charcoal border-t-2 border-t-champagne/80 bg-navy/70 p-6 sm:p-8 text-sm font-mono uppercase tracking-[0.14em] text-silver">
                  Loading confidential inquiry form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Compact Channels & Crisis Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <div className="border border-charcoal bg-navy/50 p-5 sm:p-6 space-y-4 rounded-none">
              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-4 h-4 text-champagne mt-1.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-serif text-2xl text-ice hover:text-champagne-light transition-colors break-all"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/[0.08]">
                <MapPin
                  className="w-4 h-4 text-champagne mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm text-ice">{SITE.location}</p>
                  <p className="text-xs text-silver mt-0.5">
                    {SITE.appointmentNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-[0.12em]">
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-platinum hover:text-champagne transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-platinum hover:text-champagne transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Compact Inline 3-Step Intake Strip */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-silver">
                <span>
                  <span className="text-champagne">01</span> Senior Review
                </span>
                <span className="text-steel" aria-hidden="true">·</span>
                <span>
                  <span className="text-champagne">02</span> Mutual NDA
                </span>
                <span className="text-steel" aria-hidden="true">·</span>
                <span>
                  <span className="text-champagne">03</span> Private Call
                </span>
              </div>
            </div>

            <div className="border border-champagne/40 bg-navy/75 p-4 sm:p-5 flex items-center justify-between gap-4 rounded-none">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="w-4 h-4 text-champagne shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                    24/7 Crisis Desk
                  </p>
                  <p className="text-xs sm:text-sm text-platinum mt-0.5">
                    Select Urgent Crisis above for priority triage.
                  </p>
                </div>
              </div>
              <Link
                href="/services/crisis-management/"
                aria-label="Crisis Management capabilities"
                className="shrink-0 w-9 h-9 border border-champagne/40 hover:bg-champagne hover:text-midnight text-champagne flex items-center justify-center transition-colors rounded-none"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
