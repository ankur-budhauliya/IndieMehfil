"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { GalleryFilters } from "./GalleryFilters";
import { GalleryGrid } from "./GalleryGrid";
import { GalleryLightbox } from "./GalleryLightbox";

interface GallerySectionProps {
  items: GalleryItem[];
  showViewAll?: boolean;
  enableMosaic?: boolean;
  enableMasonry?: boolean;
  headingAs?: "h1" | "h2";
}

export function GallerySection({
  items,
  showViewAll = true,
  enableMosaic = true,
  enableMasonry = false,
  headingAs: HeadingTag = "h2",
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    React.useState<GalleryCategory>("ALL MOMENTS");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const counts = React.useMemo(() => {
    const map = {} as Record<GalleryCategory, number>;
    for (const cat of GALLERY_CATEGORIES) {
      map[cat] =
        cat === "ALL MOMENTS"
          ? items.length
          : items.filter((item) => item.category === cat).length;
    }
    return map;
  }, [items]);

  const filteredItems = React.useMemo(() => {
    if (activeCategory === "ALL MOMENTS") {
      return items;
    }
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const useMosaicMode = enableMosaic && activeCategory === "ALL MOMENTS";

  function handleSelectCategory(category: GalleryCategory) {
    setActiveCategory(category);
    setLightboxIndex(null);
  }

  function handleOpenItem(item: GalleryItem) {
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }

  return (
    <SectionContainer
      id="moments-gallery"
      surface="midnight"
      className="border-t border-white/12"
      aria-labelledby="gallery-section-heading"
    >
      <MotionReveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                aria-hidden="true"
              />
              <span className="label-eyebrow text-[#888888]">
                The Memories We Make
              </span>
            </div>

            <HeadingTag
              id="gallery-section-heading"
              className="heading-section text-white"
            >
              Every Mehfil{" "}
              <span className="text-[#ED1C24]">Has a Story.</span>
            </HeadingTag>

            <p className="max-w-xl text-base leading-relaxed text-[#F5F3F0]/80 sm:text-lg">
              Some moments deserve more than a memory. A glimpse into the music,
              people and experiences that make IndieMehfil special.
            </p>
          </div>

          {showViewAll ? (
            <div className="shrink-0">
              <BrandButton href="/gallery" variant="outline-dark" size="md">
                <span>View All Moments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
            </div>
          ) : null}
        </div>
      </MotionReveal>

      <div className="mt-10 space-y-8">
        <GalleryFilters
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          counts={counts}
        />

        <GalleryGrid
          items={filteredItems}
          mosaicMode={useMosaicMode}
          masonryMode={enableMasonry}
          onSelectItem={handleOpenItem}
        />
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </SectionContainer>
  );
}
