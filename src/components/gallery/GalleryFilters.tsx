"use client";

import { motion, useReducedMotion } from "motion/react";
import { GALLERY_CATEGORIES, type GalleryCategory } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryFiltersProps {
  activeCategory: GalleryCategory;
  onSelectCategory: (category: GalleryCategory) => void;
  counts: Record<GalleryCategory, number>;
}

export function GalleryFilters({
  activeCategory,
  onSelectCategory,
  counts,
}: GalleryFiltersProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label="Filter gallery moments by category"
      className="flex flex-wrap items-center gap-2 border-b border-white/12 pb-6"
    >
      {GALLERY_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category] ?? 0;

        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]",
              isActive
                ? "border-[#ED1C24] text-white"
                : "border-white/12 bg-[#242424]/60 text-[#888888] hover:border-white/30 hover:text-white"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : "gallery-filter-bg"}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 -z-0 bg-[#ED1C24]"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">{category}</span>
            <span
              className={cn(
                "relative z-10 text-[10px]",
                isActive ? "text-white/85" : "text-[#888888]"
              )}
            >
              {String(count).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );
}
