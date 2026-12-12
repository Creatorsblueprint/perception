import Image from "next/image";
import type { ClientProfile } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

interface ClientsSectionProps {
  items: ClientProfile[];
}

export function ClientsSection({ items }: ClientsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="bg-midnight border-t border-charcoal py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <Eyebrow className="mb-4">Our Clients</Eyebrow>
            <h2 className="text-section text-ice">
              People We Have Worked With.
            </h2>
          </div>
          <p className="text-sm text-silver max-w-md leading-relaxed">
            Selected public figures, founders, investors, and legal leaders we
            have supported across strategic communications and reputation
            advisory.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {items.map((client, idx) => (
            <Reveal key={client.id} delay={idx * 0.06}>
              <article className="group h-full border border-charcoal hover:border-silver/70 bg-navy/40 transition-colors duration-300 flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(circle_at_top,_#193049_0%,_#0C2035_65%,_#041628_100%)] border-b border-charcoal">
                  <Image
                    src={client.image}
                    alt={`${client.name} — ${client.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    style={{ objectPosition: client.objectPosition ?? "50% 15%" }}
                    className="object-cover scale-[1.02] grayscale contrast-[1.06] brightness-[0.94] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.06] transition-all duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 font-mono text-[10px] tracking-[0.14em] text-ice/80 bg-midnight/75 border border-charcoal/80 px-2 py-0.5">
                    {client.index}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-ice group-hover:text-silver transition-colors">
                      {client.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-platinum/85 leading-relaxed">
                      {client.role}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
