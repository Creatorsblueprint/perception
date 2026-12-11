import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  wide?: boolean;
  className?: string;
}

export function Container({
  children,
  wide = false,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16 ${
        wide ? "max-w-[1560px]" : "max-w-[1360px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
