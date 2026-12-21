import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { SITE } from "@/src/content/site";
import { REGIONAL_PUBLICATIONS } from "@/src/content/services";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { CountUp } from "@/src/components/ui/CountUp";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { ParallaxImage } from "@/src/components/ui/ParallaxImage";
import { Reveal } from "@/src/components/ui/Reveal";

const KEYNOTE_BARS = [28, 42, 54, 66, 78, 90, 100];

export function VisualBento() {
  return (
    <section className="bg-midnight border-t border-charcoal py-20 sm:py-28 lg:py-36">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <Eyebrow className="mb-3 !text-champagne/90">
              03 / Capabilities &amp; Reach
            </Eyebrow>
            <h2 className="text-section text-ice max-w-2xl">
              Precision Across Every Dimension.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/services/"
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:text-champagne transition-colors"
            >
              <span>All 7 Practices</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              href="/process/"
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:text-champagne transition-colors"
            >
              <span>7-Stage Process</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </Reveal>

        {/* Sharp Architectural Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Protect & Restore */}
          <SpotlightCard className="lg:col-span-7 border border-charcoal bg-navy/60 rounded-none min-h-[300px] sm:min-h-[420px]">
            <Link
              href="/services/protection-restoration/"
              className="group relative flex flex-col justify-between h-full p-6 sm:p-10"
            >
              <ParallaxImage
                src="/images/refraction-glass.jpg"
                alt="Dark midnight-navy fluted glass refracting brushed champagne light"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="!absolute inset-0"
                imageClassName="opacity-70 group-hover:opacity-85 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/20"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne px-3 py-1 bg-midnight/75 border border-white/[0.12]">
                  01 · Protect &amp; Restore
                </span>
                <span className="w-10 h-10 bg-midnight/75 border border-white/[0.16] flex items-center justify-center text-ice group-hover:bg-champagne group-hover:text-midnight group-hover:border-champagne transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 max-w-lg mt-auto pt-16 sm:pt-24">
                <h3 className="font-serif text-3xl sm:text-5xl text-ice leading-none">
                  Protect &amp; Restore
                </h3>
                <p className="mt-3 text-sm sm:text-base text-platinum/90 leading-relaxed">
                  Lawful takedowns, search repair, and digital identity shields.
                </p>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 2: Crisis Response (Upgraded Relevant Command Visual) */}
          <SpotlightCard className="lg:col-span-5 border border-charcoal bg-navy/60 rounded-none min-h-[300px] sm:min-h-[420px]">
            <Link
              href="/services/crisis-management/"
              className="group relative flex flex-col justify-between h-full p-6 sm:p-10"
            >
              <ParallaxImage
                src="/images/crisis-response-editorial.jpg"
                alt="Single lit executive floor in a dark glass skyscraper at twilight representing 24/7 crisis command"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="!absolute inset-0"
                imageClassName="opacity-75 group-hover:opacity-90 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/45 to-midnight/20"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne px-3 py-1 bg-midnight/75 border border-white/[0.12]">
                  02 · Crisis Response
                </span>
                <span className="w-10 h-10 bg-midnight/75 border border-white/[0.16] flex items-center justify-center text-ice group-hover:bg-champagne group-hover:text-midnight group-hover:border-champagne transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-16 sm:pt-24">
                <h3 className="font-serif text-3xl sm:text-5xl text-ice leading-none">
                  Crisis Response
                </h3>
                <p className="mt-3 text-sm sm:text-base text-platinum/90 leading-relaxed">
                  Rapid containment when every second matters.
                </p>
              </div>
            </Link>
          </SpotlightCard>

          {/* Card 3: Keynote Reach Metrics — 100M / 450+ / 75 */}
          <SpotlightCard className="lg:col-span-5 border border-charcoal bg-navy/60 rounded-none p-6 sm:p-10 min-h-[300px] sm:min-h-[420px]">
            <div className="h-full flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne px-3 py-1 bg-midnight/75 border border-white/[0.12]">
                  03 · Amplify &amp; Reach
                </span>
                <span
                  title={SITE.disclaimers.audience}
                  aria-label={SITE.disclaimers.audience}
                  className="text-silver hover:text-ice cursor-help"
                >
                  <Info className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div>
                <p className="font-serif text-6xl sm:text-8xl text-ice leading-none">
                  <CountUp value={100} suffix="M" />
                </p>
                <p className="mt-3 text-sm text-silver">
                  Combined potential creator audience
                </p>

                <div className="mt-6 flex items-end gap-1.5 h-10" aria-hidden="true">
                  {KEYNOTE_BARS.map((pct, i) => (
                    <div
                      key={pct}
                      style={{ height: `${pct}%` }}
                      className={`flex-1 ${
                        i >= 5
                          ? "bg-champagne"
                          : i >= 3
                          ? "bg-silver/50"
                          : "bg-white/[0.12]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-charcoal">
                <div>
                  <p className="font-serif text-4xl text-ice leading-none">
                    <CountUp value={450} suffix="+" />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver mt-2">
                    Creators
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-serif text-4xl text-ice leading-none">
                      <CountUp value={75} />
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver mt-2">
                      Nationalities
                    </p>
                  </div>
                  <Link
                    href="/services/creator-network/"
                    aria-label="Explore Creator Network"
                    className="w-10 h-10 bg-midnight/75 border border-white/[0.16] flex items-center justify-center text-ice hover:bg-champagne hover:text-midnight hover:border-champagne transition-all duration-200"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Private Advisory */}
          <SpotlightCard className="lg:col-span-7 border border-charcoal bg-navy/60 rounded-none min-h-[300px] sm:min-h-[420px]">
            <Link
              href="/services/private-advisory/"
              className="group relative flex flex-col justify-between h-full p-6 sm:p-10"
            >
              <ParallaxImage
                src="/images/dubai-obsidian-reflection.jpg"
                alt="Sleek Dubai skyscraper reflecting in dark obsidian water at twilight"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="!absolute inset-0"
                imageClassName="opacity-75 group-hover:opacity-90 transition-opacity duration-500 object-[50%_50%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-midnight/15"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne px-3 py-1 bg-midnight/75 border border-white/[0.12]">
                  04 · Private Office
                </span>
                <span className="w-10 h-10 bg-midnight/75 border border-white/[0.16] flex items-center justify-center text-ice group-hover:bg-champagne group-hover:text-midnight group-hover:border-champagne transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 max-w-lg mt-auto pt-16 sm:pt-24">
                <h3 className="font-serif text-3xl sm:text-5xl text-ice leading-none">
                  Private Advisory
                </h3>
                <p className="mt-3 text-sm sm:text-base text-platinum/90 leading-relaxed">
                  Signed NDAs. Bespoke counsel. Zero standardised packages.
                </p>
              </div>
            </Link>
          </SpotlightCard>
        </div>

        {/* Regional Editorial Press Strip */}
        <div className="mt-5 border border-charcoal bg-navy/45 px-5 sm:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
              Regional Media
            </span>
            {REGIONAL_PUBLICATIONS.map((pub) => (
              <span key={pub} className="font-serif text-lg sm:text-xl text-ice">
                {pub}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span
              title={SITE.disclaimers.publications}
              className="text-[11px] text-silver/80 max-w-xs hidden xl:inline"
            >
              {SITE.disclaimers.publications}
            </span>
            <Link
              href="/services/media-communications/"
              className="group shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ice hover:text-champagne transition-colors"
            >
              <span>Media &amp; PR</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
