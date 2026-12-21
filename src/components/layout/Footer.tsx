import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy border-t border-charcoal text-platinum">
      <Container wide className="pt-14 pb-24 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-charcoal">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Perception — Home">
              <Image
                src="/logos/perception-by-cb-light.png"
                alt="Perception by CreatorsBlueprint"
                width={220}
                height={73}
                className="h-10 w-auto"
              />
            </Link>
            <p className="font-serif text-2xl text-ice">{SITE.tagline}</p>
            <p className="text-sm text-platinum/85 max-w-sm leading-relaxed">
              {SITE.subtitle}. {SITE.appointmentNote}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
              {SITE.regionLine}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-5">
              Advisory Services
            </p>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="text-platinum/90 hover:text-ice transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:contents">
            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-5">
                Practice
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/about/" className="text-platinum/90 hover:text-ice transition-colors">
                    About Perception
                  </Link>
                </li>
                <li>
                  <Link href="/who-we-support/" className="text-platinum/90 hover:text-ice transition-colors">
                    Who We Support
                  </Link>
                </li>
                <li>
                  <Link href="/process/" className="text-platinum/90 hover:text-ice transition-colors">
                    The Perception Framework
                  </Link>
                </li>
                <li>
                  <Link href="/services/crisis-management/" className="text-platinum/90 hover:text-ice transition-colors">
                    Crisis Response
                  </Link>
                </li>
                <li>
                  <Link href="/contact/" className="text-platinum/90 hover:text-ice transition-colors">
                    Private Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-5">
                Direct Channels
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-ice hover:text-silver transition-colors break-all"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-platinum/90 hover:text-ice transition-colors"
                  >
                    Instagram ({SITE.social.instagramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-platinum/90 hover:text-ice transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="pt-2 text-xs text-silver">
                  {SITE.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-silver">
          <p>
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy/" className="hover:text-ice transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-ice transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
