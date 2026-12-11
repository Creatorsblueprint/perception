import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ServiceIndexRow {
  index: string;
  title: string;
  description: string;
  href: string;
  tag?: string;
}

interface ServiceIndexProps {
  rows: ServiceIndexRow[];
}

export function ServiceIndex({ rows }: ServiceIndexProps) {
  return (
    <div className="border-b border-charcoal">
      {rows.map((row) => (
        <Link
          key={`${row.index}-${row.title}`}
          href={row.href}
          className="group block border-t border-charcoal hover:border-silver/70 transition-colors duration-300 py-7 sm:py-9"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
            <div className="md:col-span-2 flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.14em] text-silver group-hover:text-ice group-hover:translate-x-1 transition-all duration-200">
                {row.index}
              </span>
              {row.tag && (
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver/80 border border-charcoal px-2 py-0.5">
                  {row.tag}
                </span>
              )}
            </div>

            <div className="md:col-span-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-ice group-hover:text-silver transition-colors duration-200">
                {row.title}
              </h3>
            </div>

            <div className="md:col-span-5">
              <p className="text-sm sm:text-base text-platinum/90 leading-relaxed">
                {row.description}
              </p>
            </div>

            <div className="md:col-span-1 flex md:justify-end">
              <ArrowRight
                aria-hidden="true"
                className="w-5 h-5 text-silver opacity-70 group-hover:opacity-100 group-hover:text-ice group-hover:translate-x-1.5 transition-all duration-200"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
