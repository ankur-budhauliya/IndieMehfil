"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type BrandButtonVariant =
  | "primary"
  | "secondary"
  | "text"
  | "text-light"
  | "crimson"
  | "ivory"
  | "obsidian"
  | "outline-dark"
  | "outline-light";

export type BrandButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<BrandButtonVariant, string> = {
  // Design-system canonical variants
  primary:
    "bg-[#ED1C24] text-white border border-[#ED1C24] hover:bg-[#FF454B] hover:border-[#FF454B]",
  secondary:
    "bg-[#242424] text-white border border-white/20 hover:border-white hover:bg-[#080808]",
  text:
    "bg-transparent text-white border-b border-white/30 rounded-none px-0 hover:text-[#FF454B] hover:border-[#FF454B]",
  "text-light":
    "bg-transparent text-[#080808] border-b border-[#080808]/35 rounded-none px-0 hover:text-[#ED1C24] hover:border-[#ED1C24]",

  // Semantic & surface aliases
  crimson:
    "bg-[#ED1C24] text-white border border-[#ED1C24] hover:bg-[#FF454B] hover:border-[#FF454B]",
  ivory:
    "bg-[#F5F3F0] text-[#080808] border border-[#F5F3F0] hover:bg-white",
  obsidian:
    "bg-[#080808] text-white border border-[#080808] hover:bg-[#242424]",
  "outline-dark":
    "bg-transparent text-white border border-white/25 hover:border-white hover:bg-white/5",
  "outline-light":
    "bg-transparent text-[#080808] border border-[#080808]/25 hover:border-[#080808] hover:bg-[#080808]/5",
};

const sizeClasses: Record<BrandButtonSize, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.12em]",
  md: "h-11 px-6 text-xs tracking-[0.14em]",
  lg: "h-12 px-7 text-xs tracking-[0.16em]",
};

interface BrandButtonProps {
  children: React.ReactNode;
  variant?: BrandButtonVariant;
  size?: BrandButtonSize;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function BrandButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className,
  ariaLabel,
}: BrandButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTextVariant = variant === "text" || variant === "text-light";

  const sharedClass = cn(
    "group relative inline-flex items-center justify-center gap-2.5 font-sans font-semibold uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:pointer-events-none disabled:opacity-50",
    isTextVariant ? "h-auto py-1 text-xs tracking-[0.14em]" : "rounded-sm",
    !isTextVariant && sizeClasses[size],
    variantClasses[variant],
    className
  );

  const hoverMotion =
    prefersReducedMotion || isTextVariant || disabled ? undefined : { y: -1 };
  const tapMotion =
    prefersReducedMotion || disabled ? undefined : { scale: 0.99 };

  if (href) {
    return (
      <motion.div
        whileHover={hoverMotion}
        whileTap={tapMotion}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="inline-block"
      >
        <Link href={href} className={sharedClass} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={hoverMotion}
      whileTap={tapMotion}
      transition={{ duration: 0.16, ease: "easeOut" }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={sharedClass}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
