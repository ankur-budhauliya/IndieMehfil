"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = React.useRef<number | null>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  const handlePrev = React.useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const prevIndex = (activeIndex - 1 + items.length) % items.length;
    onNavigate(prevIndex);
  }, [activeIndex, items.length, onNavigate]);

  const handleNext = React.useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const nextIndex = (activeIndex + 1) % items.length;
    onNavigate(nextIndex);
  }, [activeIndex, items.length, onNavigate]);

  React.useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;

    const delta = endX - touchStartX.current;
    if (delta > 45) {
      handlePrev();
    } else if (delta < -45) {
      handleNext();
    }
    touchStartX.current = null;
  }

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image viewer: ${activeItem.momentLabel}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#080808]/96 p-4 backdrop-blur-md sm:p-6"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
              <span className="text-[#ED1C24]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className="text-white/25">|</span>
              <span className="text-[#F5F3F0]">{activeItem.category}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#242424] text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="absolute left-2 z-20 hidden h-12 w-12 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/80 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] sm:inline-flex"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[72vh] max-w-[92vw] items-center justify-center sm:max-w-[80vw]"
            >
              <Image
                src={activeItem.image.src}
                alt={activeItem.image.alt}
                width={activeItem.image.width}
                height={activeItem.image.height}
                priority
                sizes="(max-width: 640px) 92vw, 80vw"
                className="max-h-[72vh] w-auto max-w-full rounded-sm border border-white/12 object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="absolute right-2 z-20 hidden h-12 w-12 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/80 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] sm:inline-flex"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-display text-2xl tracking-[0.02em] text-white uppercase">
                {activeItem.momentLabel}
              </p>
              <p className="text-sm text-[#F5F3F0]/80">{activeItem.caption}</p>
            </div>

            <div className="flex w-full items-center justify-between gap-3 sm:hidden">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-white/20 bg-[#242424] py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-white/20 bg-[#242424] py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
