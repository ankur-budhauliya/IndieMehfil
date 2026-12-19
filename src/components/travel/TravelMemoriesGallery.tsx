"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { TravelPageData } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { MotionReveal } from "@/components/common/MotionReveal";
import { cn } from "@/lib/utils";

interface TravelMemoriesGalleryProps {
  section: TravelPageData["memoriesSection"];
}

export function TravelMemoriesGallery({ section }: TravelMemoriesGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const items = section.items;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  React.useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length]);

  return (
    <>
      <SectionContainer
        id="travel-memories"
        surface="charcoal"
        className="border-t border-white/12"
        aria-labelledby="travel-memories-heading"
      >
        <MotionReveal>
          <div className="flex flex-col gap-5 border-b border-white/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                  aria-hidden="true"
                />
                <span className="label-eyebrow text-[#D6A64B]">
                  {section.eyebrow}
                </span>
              </div>

              <h2
                id="travel-memories-heading"
                className="heading-section text-white"
              >
                {section.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#E8DFD0]/75 sm:text-base">
              {section.description}
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetrical 12-Col Editorial Mosaic */}
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {items.map((item, idx) => {
            // Alternate 7+5, 5+7, 7+5 pattern across 6 items
            const gridSpan =
              idx === 0 || idx === 3 || idx === 4
                ? "md:col-span-7"
                : "md:col-span-5";

            return (
              <motion.figure
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-white/12 bg-[#080808] transition-colors duration-300 hover:border-[#D6A64B]",
                  gridSpan
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.themeLabel}: ${item.caption}`}
                  className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:h-[340px] lg:h-[400px]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      style={{
                        objectPosition: item.image.objectPosition ?? "50% 48%",
                      }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/88 via-[#080808]/15 to-transparent"
                      aria-hidden="true"
                    />

                    <span
                      className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/75 text-white opacity-90 transition-all group-hover:border-[#D6A64B] group-hover:text-[#D6A64B]"
                      aria-hidden="true"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>

                    <div className="absolute right-5 bottom-4 left-5 flex flex-col gap-1">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6A64B]">
                        {item.themeLabel}
                      </span>
                      <p className="text-sm font-medium text-[#E8DFD0] sm:text-base">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </SectionContainer>

      {/* Lightbox Overlay */}
      {activeItem !== null && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.themeLabel}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#080808]/95 p-4 backdrop-blur-xs sm:p-8"
        >
          <div className="flex w-full max-w-6xl items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#D6A64B]">
                {activeItem.themeLabel}
              </span>
              <p className="text-sm text-[#E8DFD0] sm:text-base">
                {activeItem.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery viewer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/25 bg-[#242424] text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-4 flex w-full max-w-6xl flex-1 items-center justify-center">
            <div className="relative h-[62vh] w-full sm:h-[72vh]">
              <Image
                src={activeItem.image.src}
                alt={activeItem.image.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + items.length) % items.length
                )
              }
              aria-label="Previous image"
              className="inline-flex h-11 items-center gap-2 rounded-sm border border-white/25 bg-[#242424] px-4 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#D6A64B]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
              aria-label="Next image"
              className="inline-flex h-11 items-center gap-2 rounded-sm border border-white/25 bg-[#242424] px-4 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#D6A64B]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
