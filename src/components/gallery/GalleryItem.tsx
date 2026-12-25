"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Maximize2 } from "lucide-react";
import type { GalleryItem as GalleryItemType } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryItemProps {
  item: GalleryItemType;
  onOpen: (item: GalleryItemType) => void;
  mosaicMode?: boolean;
  masonryMode?: boolean;
  index?: number;
}

const mosaicSpanClasses: Record<
  NonNullable<GalleryItemType["span"]>,
  string
> = {
  dominant:
    "col-span-2 aspect-[16/10] lg:col-span-6 lg:row-span-2 lg:aspect-auto lg:h-full",
  tall: "col-span-1 row-span-2 h-full min-h-[260px] lg:col-span-3 lg:row-span-2",
  wide: "col-span-2 aspect-[16/10] lg:col-span-6 lg:row-span-1 lg:aspect-auto lg:h-full",
  standard:
    "col-span-1 aspect-[4/3] lg:col-span-3 lg:row-span-1 lg:aspect-auto lg:h-full",
};

export function GalleryItem({
  item,
  onOpen,
  mosaicMode = false,
  masonryMode = false,
  index = 0,
}: GalleryItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const isPortrait = item.image.orientation === "portrait";
  const spanClass = masonryMode
    ? cn(
        "break-inside-avoid",
        isPortrait ? "aspect-[3/4]" : "aspect-[3/2]"
      )
    : mosaicMode
      ? mosaicSpanClasses[item.span ?? "standard"]
      : isPortrait
        ? "aspect-[3/4]"
        : "aspect-[4/3]";

  return (
    <motion.div
      layout={!prefersReducedMotion && !masonryMode}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
      transition={{
        duration: 0.35,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-sm border border-white/12 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24]",
        spanClass
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Open photograph: ${item.momentLabel} — ${item.caption}`}
        className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-inset"
      >
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={
            masonryMode
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              : mosaicMode && (item.span === "dominant" || item.span === "wide")
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          }
          style={{ objectPosition: item.image.objectPosition ?? "50% 45%" }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/18 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95"
          aria-hidden="true"
        />

        {/* Top right expand cue */}
        <span
          className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/80 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>

        {/* Bottom moment metadata */}
        <div className="absolute right-0 bottom-0 left-0 p-3.5 sm:p-4">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
            {item.category}
          </span>
          <p className="mt-1 font-display text-lg leading-tight tracking-[0.02em] text-white uppercase sm:text-xl">
            {item.momentLabel}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F5F3F0]/80 opacity-90 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
            {item.caption}
          </p>
        </div>
      </button>
    </motion.div>
  );
}
