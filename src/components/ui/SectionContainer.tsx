import * as React from "react";
import { cn } from "@/lib/utils";

export type SectionSurface = "midnight" | "charcoal" | "offwhite";
export type SectionSpacing = "default" | "compact" | "none";

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  innerClassName?: string;
}

const surfaceClasses: Record<SectionSurface, string> = {
  midnight: "section-dark",
  charcoal: "section-charcoal",
  offwhite: "section-offwhite",
};

const spacingClasses: Record<SectionSpacing, string> = {
  default: "section-spacing",
  compact: "py-12 sm:py-16",
  none: "",
};

export function SectionContainer({
  surface = "midnight",
  spacing = "default",
  className,
  innerClassName,
  children,
  ...props
}: SectionContainerProps) {
  return (
    <section
      className={cn(
        surfaceClasses[surface],
        spacingClasses[spacing],
        className
      )}
      {...props}
    >
      <div className={cn("container-editorial", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
