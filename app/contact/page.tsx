import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  MapPin,
  ShieldCheck,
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

const NEXT_STEPS = [
  {
    index: "01",
    title: "Direct Senior Review",
    description:
      "Your inquiry is reviewed directly by our advisory desk—never delegated to external call centres.",
  },
  {
    index: "02",
    title: "Mutual NDA Execution",
    description:
      "Non-disclosure agreements are executed before any sensitive documentation or names are shared.",
  },
  {
    index: "03",
    title: "Private Strategy Call",
    description:
      "A discreet briefing to assess exposure, objectives, timelines, and bespoke scope.",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-midnight">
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

        {/* Compact Header Above Grid so Mobile Leads Reach Form Immediately */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <Eyebrow className="mb-4 !text-champagne/90">
            Private Client Desk
          </Eyebrow>
          <h1 className="text-display text-ice">
            Begin in <em className="italic text-champagne-light">Confidence.</em>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-platinum/90 leading-relaxed max-w-2xl">
            Every engagement begins with a confidential initial consultation.
            Non-disclosure agreements are executed prior to sharing sensitive
            documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form Column — First on Mobile for Immediate Conversion */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <Suspense
              fallback={
                <div className="border border-charcoal border-t-2 border-t-champagne/80 bg-navy/70 p-8 sm:p-10 text-sm font-mono uppercase tracking-[0.14em] text-silver">
                  Loading confidential inquiry form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Trust & Direct Channels Column — Left on Desktop, Below Form on Mobile */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
            {/* Confidentiality & What Happens Next */}
            <div className="border border-charcoal bg-navy/50 p-6 sm:p-7 rounded-none">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne mb-5">
                What Happens Next
              </p>
              <ol className="divide-y divide-white/[0.08]">
                {NEXT_STEPS.map((step) => (
                  <li key={step.index} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="font-mono text-xs text-champagne/85 mt-1 shrink-0">
                      {step.index}
                    </span>
                    <div>
                      <h2 className="font-serif text-xl text-ice leading-snug">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-sm text-platinum/85 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Direct Channels */}
            <div className="border border-charcoal bg-navy/50 p-6 sm:p-7 space-y-5 rounded-none">
              <div className="flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-champagne mt-1 shrink-0"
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

              <div className="flex items-start gap-4 pt-5 border-t border-white/[0.08]">
                <MapPin
                  className="w-5 h-5 text-champagne mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                    Office
                  </p>
                  <p className="text-base text-ice">{SITE.location}</p>
                  <p className="text-xs text-silver mt-0.5">
                    {SITE.appointmentNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-white/[0.08]">
                <ShieldCheck
                  className="w-5 h-5 text-champagne mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                    Direct Channels
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mt-1.5 text-sm">
                    <a
                      href={SITE.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-platinum hover:text-champagne transition-colors"
                    >
                      <span>Instagram ({SITE.social.instagramHandle})</span>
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
                </div>
              </div>
            </div>

            {/* 24/7 Urgent Crisis Desk */}
            <div className="border border-champagne/40 bg-navy/75 p-6 space-y-3 rounded-none">
              <div className="flex items-center gap-2.5 text-champagne">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  24/7 Urgent Crisis Desk
                </span>
              </div>
              <p className="text-sm text-platinum leading-relaxed">
                Facing an active reputational or media threat? Switch the form
                to Urgent Crisis Desk for priority triage, or review our
                rapid-response practice.
              </p>
              <Link
                href="/services/crisis-management/"
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ice hover:text-champagne transition-colors pt-1"
              >
                <span>Crisis Management Capabilities</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
