import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { SITE } from "@/src/content/site";
import { REGIONAL_PUBLICATIONS } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { CountUp } from "@/src/components/ui/CountUp";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { ParallaxImage } from "@/src/components/ui/ParallaxImage";
import { Reveal } from "@/src/components/ui/Reveal";

const KEYNOTE_BARS = [28, 40, 52, 64, 78, 90, 100];

export function NetworkBento() {
  return (
    <section className="bg-midnight border-t border-charcoal py-28 sm:py-36 lg:py-44">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <Eyebrow className="mb-4">03 / Reach &amp; Influence</Eyebrow>
            <h2 className="text-section text-ice">Your Narrative. Amplified.</h2>
          </div>
          <p className="font-serif italic text-2xl text-silver">
            The right narrative. The right audience.
          </p>
        </Reveal>

        {/* Apple Keynote Style 5-Tile Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tile 1: 100M Audience Reach + Keynote Proportional Scale */}
          <SpotlightCard className="lg:col-span-5 border border-charcoal bg-navy/55 p-8 sm:p-10">
            <div className="h-full flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Network Reach
                </span>
                <span
                  title={SITE.disclaimers.audience}
                  className="text-silver hover:text-ice cursor-help"
                  aria-label={SITE.disclaimers.audience}
                >
                  <Info className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div>
                <p className="font-serif text-6xl sm:text-7xl text-ice leading-none">
                  <CountUp value={100} suffix="M" />
                </p>
                <p className="mt-4 text-base text-platinum">
                  Combined potential creator audience
                </p>

                {/* Minimalist Keynote Scale Bar */}
                <div className="mt-6 grid grid-cols-5 gap-1.5" aria-hidden="true">
                  <div className="h-1 bg-champagne" />
                  <div className="h-1 bg-champagne" />
                  <div className="h-1 bg-champagne" />
                  <div className="h-1 bg-champagne/70" />
                  <div className="h-1 bg-charcoal" />
                </div>
              </div>

              <p className="text-[11px] text-silver/85 border-t border-charcoal pt-4 leading-relaxed">
                {SITE.disclaimers.audience}
              </p>
            </div>
          </SpotlightCard>

          {/* Tile 2: 450+ Creators + Ascending Keynote Micro-Bars */}
          <SpotlightCard className="lg:col-span-4 border border-charcoal bg-navy/55 p-8 sm:p-10">
            <div className="h-full flex flex-col justify-between gap-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Curated Roster
              </span>

              <div>
                <p className="font-serif text-6xl sm:text-7xl text-ice leading-none">
                  <CountUp value={450} suffix="+" />
                </p>
                <p className="mt-4 text-base text-platinum">
                  Creators within our network
                </p>

                {/* Keynote Ascending Proportion Bars */}
                <div
                  className="mt-6 flex items-end gap-2 h-12"
                  aria-hidden="true"
                >
                  {KEYNOTE_BARS.map((pct, idx) => (
                    <div
                      key={pct}
                      style={{ height: `${pct}%` }}
                      className={`flex-1 ${
                        idx >= 5
                          ? "bg-champagne"
                          : idx >= 3
                          ? "bg-silver/65"
                          : "bg-charcoal"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <Link
                href="/services/creator-network/"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-champagne hover:text-ice transition-colors"
              >
                <span>Creator Network</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SpotlightCard>

          {/* Tile 3: 75 Nationalities & Global Multicultural Access */}
          <SpotlightCard className="lg:col-span-3 border border-charcoal bg-navy/55 p-8 sm:p-10">
            <div className="h-full flex flex-col justify-between gap-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Cultural Footprint
              </span>

              <div className="space-y-6">
                <div>
                  <p className="font-serif text-5xl sm:text-6xl text-ice leading-none">
                    <CountUp value={75} />
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                    Nationalities Represented
                  </p>
                </div>

                <div className="pt-6 border-t border-charcoal">
                  <p className="font-serif text-4xl sm:text-5xl text-ice leading-none">
                    Global
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                    Multicultural Access
                  </p>
                </div>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
                Multilingual Campaigns
              </span>
            </div>
          </SpotlightCard>

          {/* Tile 4: Regional Media & Editorial Opportunities with Parallax Studio Backdrop */}
          <SpotlightCard className="lg:col-span-7 border border-charcoal bg-navy/70">
            <div className="relative h-full p-8 sm:p-10 flex flex-col justify-between gap-8">
              <ParallaxImage
                src="/images/editorial-media-studio.jpg"
                alt=""
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="!absolute inset-0 pointer-events-none"
                imageClassName="opacity-25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/80 to-midnight/60 pointer-events-none"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne">
                  Regional Editorial Outreach
                </span>
                <Link
                  href="/services/media-communications/"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ice hover:text-champagne transition-colors"
                >
                  <span>Media &amp; PR</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-b border-charcoal/90 py-5">
                {REGIONAL_PUBLICATIONS.map((pub) => (
                  <p key={pub} className="font-serif text-xl sm:text-2xl text-ice">
                    {pub}
                  </p>
                ))}
              </div>

              <p className="relative z-10 text-[11px] text-silver/90 leading-relaxed">
                {SITE.disclaimers.publications}
              </p>
            </div>
          </SpotlightCard>

          {/* Tile 5: Operating Principles Keynote Numbers */}
          <SpotlightCard className="lg:col-span-5 border border-charcoal bg-navy/55 p-8 sm:p-10">
            <div className="h-full flex flex-col justify-between gap-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Engagement Standards
              </span>

              <div className="grid grid-cols-3 gap-4 border-t border-b border-charcoal py-6">
                <div>
                  <p className="font-serif text-4xl sm:text-5xl text-champagne leading-none">
                    0
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-silver">
                    Standard Packages
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl text-ice leading-none">
                    NDA
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-silver">
                    Prior to Brief
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl text-ice leading-none">
                    1:1
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-silver">
                    Private Channel
                  </p>
                </div>
              </div>

              <p className="text-xs text-platinum/90 leading-relaxed">
                Client approval required before any public communication.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </Container>
    </section>
  );
}

