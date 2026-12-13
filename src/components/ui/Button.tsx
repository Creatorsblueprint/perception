import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline-champagne" | "ghost";
type ButtonTone = "dark" | "light";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  tone?: ButtonTone;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  external?: boolean;
  disabled?: boolean;
}

const variantClasses: Record<ButtonTone, Record<ButtonVariant, string>> = {
  dark: {
    primary:
      "inline-flex items-center justify-center gap-3 h-[52px] px-7 bg-champagne text-midnight hover:bg-champagne-light font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    secondary:
      "inline-flex items-center justify-center gap-3 h-[52px] px-7 border border-silver/60 text-ice hover:bg-silver/10 hover:border-silver font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    "outline-champagne":
      "inline-flex items-center justify-center gap-2.5 h-11 px-5 border border-champagne/70 text-ice hover:bg-champagne/10 hover:border-champagne font-sans text-[11px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    ghost:
      "inline-flex items-center gap-2.5 py-2 text-ice hover:text-silver font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] relative after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-silver after:transition-transform after:duration-300 hover:after:scale-x-100 transition-colors duration-200",
  },
  light: {
    primary:
      "inline-flex items-center justify-center gap-3 h-[52px] px-7 bg-midnight text-ice hover:bg-slate font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    secondary:
      "inline-flex items-center justify-center gap-3 h-[52px] px-7 border border-midnight/50 text-ink hover:bg-midnight/5 hover:border-midnight font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    "outline-champagne":
      "inline-flex items-center justify-center gap-2.5 h-11 px-5 border border-champagne text-ink hover:bg-champagne/10 font-sans text-[11px] font-medium uppercase tracking-[0.12em] rounded-none transition-colors duration-200",
    ghost:
      "inline-flex items-center gap-2.5 py-2 text-ink hover:text-ink-subtle font-sans text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] relative after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100 transition-colors duration-200",
  },
};

export function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  tone = "dark",
  children,
  className = "",
  showArrow = true,
  external = false,
  disabled = false,
}: ButtonProps) {
  const classes = `group ${variantClasses[tone][variant]} ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          aria-hidden="true"
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
