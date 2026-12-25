import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
          className="group block border-t border-charcoal hover:border-champagne/60 transition-colors duration-300 py-4 sm:py-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center">
            <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.14em] text-champagne/85 group-hover:text-champagne transition-colors duration-200">
                  {row.index}
                </span>
                {row.tag && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver border border-white/[0.12] px-2 py-0.5 rounded-none">
                    {row.tag}
                  </span>
                )}
              </div>
              <span className="md:hidden w-8 h-8 border border-white/15 group-hover:bg-champagne group-hover:text-midnight group-hover:border-champagne text-ice flex items-center justify-center transition-colors duration-200 rounded-none shrink-0">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-ice group-hover:text-champagne-light transition-colors duration-200">
                {row.title}
              </h3>
            </div>

            <div className="md:col-span-5">
              <p className="text-sm sm:text-base text-platinum/90 leading-relaxed line-clamp-2 sm:line-clamp-none">
                {row.description}
              </p>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-end">
              <span className="w-9 h-9 border border-white/15 group-hover:bg-champagne group-hover:text-midnight group-hover:border-champagne text-ice flex items-center justify-center transition-colors duration-200 rounded-none shrink-0">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
