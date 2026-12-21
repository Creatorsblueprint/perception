import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/src/content/audiences";
import { CLIENTS } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

export function CollaborationsShowcase() {
  return (
    <section className="bg-navy border-t border-white/[0.06] py-28 sm:py-36">
      <Container>
        {/* Minimalist Audience Pill Row */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <Eyebrow className="mb-3 !text-champagne/85">
              03 / Who We Support
            </Eyebrow>
            <h2 className="text-section text-ice">
              For Those Whose Names Carry Weight.
            </h2>
          </div>
          <Link
            href="/who-we-support/"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:text-champagne transition-colors"
          >
            <span>All Profiles</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </Reveal>

        <div className="flex flex-wrap gap-2.5 pb-20 mb-20 border-b border-white/[0.08]">
          {AUDIENCES.map((aud) => (
            <Link
              key={aud.id}
              href={`/who-we-support/#${aud.id}`}
              className="px-4 py-2.5 rounded-full glass-pill text-xs sm:text-sm text-platinum hover:text-ice hover:border-champagne/55 transition-colors duration-200"
            >
              {aud.title}
            </Link>
          ))}
        </div>

        {/* Public Collaborations Portrait Gallery */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <Eyebrow className="mb-3">Public Collaborations</Eyebrow>
            <h3 className="text-section text-ice">
              Selected Public Figures &amp; Partners.
            </h3>
          </div>
          <p className="text-sm text-silver max-w-md leading-relaxed">
            Public brand, media, and advisory collaborations—distinct from
            strictly confidential private mandates.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {CLIENTS.map((client, idx) => (
            <Reveal key={client.id} delay={idx * 0.05}>
              <article className="group rounded-2xl glass-panel overflow-hidden transition-all duration-300 hover:border-champagne/40 h-full flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(circle_at_top,_#193049_0%,_#0C2035_65%,_#041628_100%)]">
                  <Image
                    src={client.image}
                    alt={`${client.name} — ${client.role}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    style={{ objectPosition: client.objectPosition ?? "50% 15%" }}
                    className="object-cover scale-[1.02] grayscale contrast-[1.06] brightness-[0.92] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.06] transition-all duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-ice/80 group-hover:text-champagne bg-midnight/75 backdrop-blur-md border border-white/[0.1] rounded-full px-2.5 py-0.5 transition-colors">
                    {client.index}
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex-1">
                  <h4 className="font-display font-medium text-base sm:text-lg text-ice group-hover:text-champagne-light transition-colors">
                    {client.name}
                  </h4>
                  <p className="mt-1 text-xs text-silver leading-relaxed">
                    {client.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
