import Image from "next/image";
import type { ClientProfile } from "@/src/content/social-proof";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Reveal } from "@/src/components/ui/Reveal";

interface ClientsSectionProps {
  items: ClientProfile[];
  surface?: "dark" | "light";
  embedded?: boolean;
}

export function ClientsSection({
  items,
  surface = "light",
  embedded = false,
}: ClientsSectionProps) {
  if (items.length === 0) return null;

  const isLight = surface === "light";

  const content = (
    <>
      <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
        <div>
          <Eyebrow tone={isLight ? "light" : "dark"} className="mb-3">
            Public Collaborations
          </Eyebrow>
          <h2
            className={`text-section ${isLight ? "text-ink" : "text-ice"}`}
          >
            Selected Public Figures &amp; Partners.
          </h2>
        </div>
        <p
          className={`text-sm max-w-md leading-relaxed ${
            isLight ? "text-ink-subtle" : "text-silver"
          }`}
        >
          Public brand, media, and advisory collaborations—distinct from
          strictly confidential private mandates.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-6 lg:pb-6">
        {items.map((client, idx) => (
          <Reveal
            key={client.id}
            delay={idx * 0.05}
            className={idx % 2 === 1 ? "lg:translate-y-6" : ""}
          >
            <article
              className={`group h-full border transition-all duration-300 flex flex-col ${
                isLight
                  ? "border-sand hover:border-ink/60 bg-stone/45 hover:bg-stone/80"
                  : "border-charcoal hover:border-silver/70 bg-navy/40"
              }`}
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden border-b bg-[radial-gradient(circle_at_top,_#193049_0%,_#0C2035_65%,_#041628_100%)] ${
                  isLight ? "border-sand" : "border-charcoal"
                }`}
              >
                <Image
                  src={client.image}
                  alt={`${client.name} — ${client.role}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  style={{ objectPosition: client.objectPosition ?? "50% 15%" }}
                  className="object-cover scale-[1.02] grayscale contrast-[1.06] brightness-[0.94] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.06] transition-all duration-500 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-80 group-hover:opacity-45 transition-opacity duration-500"
                />
                <span className="absolute top-3.5 left-3.5 font-mono text-[10px] tracking-[0.14em] text-ice/85 group-hover:text-champagne bg-midnight/80 border border-charcoal/80 px-2 py-0.5 transition-colors">
                  {client.index}
                </span>
              </div>

              <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className={`font-serif text-lg sm:text-2xl leading-snug transition-colors ${
                      isLight
                        ? "text-ink group-hover:text-ink-subtle"
                        : "text-ice group-hover:text-silver"
                    }`}
                  >
                    {client.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-[11px] sm:text-sm leading-relaxed ${
                      isLight ? "text-ink-muted" : "text-platinum/85"
                    }`}
                  >
                    {client.role}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section
      className={`border-t py-24 sm:py-32 lg:py-40 ${
        isLight
          ? "bg-alabaster border-sand text-ink-muted"
          : "bg-midnight border-charcoal text-platinum"
      }`}
    >
      <Container>{content}</Container>
    </section>
  );
}
