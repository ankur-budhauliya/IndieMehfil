"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Globe, X } from "lucide-react";
import type { Artist } from "@/types";

interface ArtistDetailModalProps {
  artist: Artist | null;
  onClose: () => void;
}

export function ArtistDetailModal({ artist, onClose }: ArtistDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    if (!artist) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [artist, onClose]);

  const hasBio = Boolean(artist?.bio && artist.bio.length > 0);

  return (
    <AnimatePresence>
      {artist ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#080808]/90 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={artist.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[#121212] text-white shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${artist.name} details`}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/85 text-white backdrop-blur-xs transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Scrollable container on mobile; split grid with scrollable bio pane on desktop */}
            <div className="flex flex-1 flex-col overflow-y-auto md:grid md:max-h-[86vh] md:grid-cols-12 md:overflow-hidden">
              {/* Artist Photograph */}
              <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#080808] md:col-span-5 md:aspect-auto md:h-full md:min-h-[480px]">
                <Image
                  src={artist.image.src}
                  alt={artist.image.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 94vw, 380px"
                  style={{
                    objectPosition: artist.image.objectPosition ?? "50% 24%",
                  }}
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121212] to-transparent md:hidden"
                  aria-hidden="true"
                />
              </div>

              {/* Artist Details & Biography */}
              <div className="flex flex-col p-6 sm:p-8 md:col-span-7 md:max-h-[86vh] md:overflow-y-auto md:p-10">
                <div className="space-y-3 pr-10">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888]">
                      IndieMehfil Artist
                    </span>
                  </div>

                  <h2
                    id={titleId}
                    className="font-display text-4xl leading-[0.96] tracking-[0.02em] text-white uppercase sm:text-5xl"
                  >
                    {artist.name}
                  </h2>

                  {artist.verifiedRoleLabel ? (
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#ED1C24]">
                      {artist.verifiedRoleLabel}
                    </p>
                  ) : null}
                </div>

                <div
                  className="my-6 h-[2px] w-12 shrink-0 bg-[#ED1C24]"
                  aria-hidden="true"
                />

                <div className="space-y-4 text-sm leading-relaxed text-[#F5F3F0]/86 sm:text-base">
                  {hasBio
                    ? artist.bio?.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))
                    : null}

                  {artist.bioHighlight ? (
                    <div className="mt-5 border-l-2 border-[#ED1C24] pl-4">
                      <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ED1C24]">
                        {artist.bioHighlight.label}
                      </p>
                      <p className="text-sm leading-relaxed text-[#F5F3F0]/90 sm:text-base">
                        {artist.bioHighlight.content}
                      </p>
                    </div>
                  ) : null}
                </div>

                {artist.socials.website ? (
                  <div className="mt-6 border-t border-white/12 pt-5">
                    <a
                      href={artist.socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#ED1C24] transition-colors hover:text-[#FF454B]"
                    >
                      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {artist.socials.website.replace(/^https?:\/\//, "")}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
