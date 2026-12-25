"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Artist } from "@/types";
import { cn } from "@/lib/utils";

interface ArtistCardProps {
  artist: Artist;
  theme?: "dark" | "light";
  showBio?: boolean;
  onSelect?: (artist: Artist, trigger: HTMLButtonElement | null) => void;
  className?: string;
}

export function ArtistCard({
  artist,
  theme = "dark",
  showBio = false,
  onSelect,
  className,
}: ArtistCardProps) {
  const isLight = theme === "light";
  const prefersReducedMotion = useReducedMotion();
  const bioPreview = artist.bio?.join(" ") ?? "";

  const cardInner = (
    <>
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#080808]">
        <Image
          src={artist.image.src}
          alt={artist.image.alt}
          fill
          sizes={
            showBio
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              : "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          }
          style={{
            objectPosition: artist.image.objectPosition ?? "50% 24%",
          }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {showBio ? (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808]/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        ) : null}
      </div>

      {showBio ? (
        <div
          className={cn(
            "flex flex-1 flex-col border-t p-5",
            isLight ? "border-[#080808]/10" : "border-white/10"
          )}
        >
          <div className="min-h-[3.1rem]">
            <h3
              className={cn(
                "font-display text-2xl leading-[1.03] tracking-[0.02em] uppercase transition-colors duration-200 group-hover:text-[#ED1C24]",
                isLight ? "text-[#080808]" : "text-white"
              )}
            >
              {artist.name}
            </h3>
          </div>

          <p
            className={cn(
              "mt-2.5 mb-5 line-clamp-3 min-h-[4.25rem] text-sm leading-relaxed",
              isLight ? "text-[#080808]/75" : "text-[#F5F3F0]/75"
            )}
          >
            {bioPreview}
          </p>

          <div
            className={cn(
              "mt-auto flex items-center justify-between gap-3 border-t pt-4",
              isLight ? "border-[#080808]/10" : "border-white/10"
            )}
          >
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 group-hover:text-[#ED1C24]",
                isLight ? "text-[#080808]/70" : "text-[#888888]"
              )}
            >
              Discover Artist
            </span>

            <span
              className={cn(
                "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors",
                isLight
                  ? "border-[#080808]/15 text-[#080808] group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24] group-hover:text-white"
                  : "border-white/18 bg-[#080808]/75 text-white group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24]"
              )}
              aria-hidden="true"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "flex flex-1 items-center justify-between gap-3 border-t px-4 py-4 sm:px-5 sm:py-4",
            isLight ? "border-[#080808]/10" : "border-white/10"
          )}
        >
          <div className="min-w-0">
            <h3
              className={cn(
                "font-display text-xl leading-[1.04] tracking-[0.02em] uppercase transition-colors duration-200 group-hover:text-[#ED1C24] sm:text-2xl lg:text-[28px]",
                isLight ? "text-[#080808]" : "text-white"
              )}
            >
              {artist.name}
            </h3>
          </div>

          <span
            className={cn(
              "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors sm:h-9 sm:w-9",
              isLight
                ? "border-[#080808]/15 text-[#080808] group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24] group-hover:text-white"
                : "border-white/18 bg-[#080808]/75 text-white group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24]"
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      )}
    </>
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-sm border transition-colors duration-300",
        isLight
          ? "border-[#080808]/14 bg-white hover:border-[#ED1C24]"
          : "border-white/12 bg-[#242424] hover:border-[#ED1C24]",
        className
      )}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={(event) => onSelect(artist, event.currentTarget)}
          className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ED1C24]"
        >
          {cardInner}
        </button>
      ) : (
        <Link
          href={`/artists/${artist.slug}`}
          className="flex h-full flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ED1C24]"
        >
          {cardInner}
        </Link>
      )}
    </motion.article>
  );
}
