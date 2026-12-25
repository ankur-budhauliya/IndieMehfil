"use client";

import { AnimatePresence } from "motion/react";
import type { GalleryItem as GalleryItemType } from "@/types";
import { GalleryItem } from "./GalleryItem";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  items: GalleryItemType[];
  mosaicMode: boolean;
  masonryMode?: boolean;
  onSelectItem: (item: GalleryItemType) => void;
}

export function GalleryGrid({
  items,
  mosaicMode,
  masonryMode = false,
  onSelectItem,
}: GalleryGridProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-sm border border-white/12 bg-[#242424] p-12 text-center">
        <p className="font-display text-2xl text-white uppercase">
          No moments in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        masonryMode
          ? "columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3"
          : mosaicMode
            ? "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:auto-rows-[220px]"
            : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      <AnimatePresence mode="popLayout">
        {items.map((item, idx) => (
          <GalleryItem
            key={item.id}
            item={item}
            index={idx}
            mosaicMode={mosaicMode}
            masonryMode={masonryMode}
            onOpen={onSelectItem}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
