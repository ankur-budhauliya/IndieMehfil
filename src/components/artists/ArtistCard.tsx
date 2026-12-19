"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Disc3 } from "lucide-react";
import type { Artist } from "@/types";
import { cn } from "@/lib/utils";

interface ArtistCardProps {
  artist: Artist;
  theme?: "dark" | "light";
  variant?: "grid" | "editorial";
  indexLabel?: string;
  className?: string;
}

export function ArtistCard({
  artist,
  theme = "dark",
  variant = "grid",
  indexLabel,
  className,
}: ArtistCardProps) {
  const isLight = theme === "light";
  const imageSrc = artist.image?.src ?? artist.portraitImage;
  const imageAlt = artist.image?.alt ?? artist.portraitAlt;
  const objectPosition = artist.image?.objectPosition ?? "50% 25%";

  if (variant === "editorial") {
    return (
      <motion.article
        whileHover={{ x: 4 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group relative overflow-hidden rounded-sm border border-white/12 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24]",
          className
        )}
      >
        <Link
          href={`/artists/${artist.slug}`}
          className="grid h-full grid-cols-1 sm:grid-cols-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080808] sm:col-span-5 sm:aspect-auto sm:min-h-[195px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 240px"
              style={{ objectPosition }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#242424]/40"
              aria-hidden="true"
            />
            {indexLabel ? (
              <span className="absolute top-3 left-3 bg-[#080808]/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#ED1C24]">
                {indexLabel}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col justify-between gap-4 p-5 sm:col-span-7 sm:p-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
                  {artist.genreLabels.slice(0, 2).join(" / ")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888]">
                  {artist.originCityLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl leading-[1.02] tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#FF454B] sm:text-3xl">
                {artist.name}
              </h3>

              <p className="line-clamp-2 text-sm leading-relaxed text-[#F5F3F0]/75">
                {artist.tagline}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                {artist.isDemo
                  ? "Demo Showcase"
                  : `${artist.mehfilAppearances} Mehfils`}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors group-hover:text-[#ED1C24]">
                <span>Profile</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-sm border transition-colors duration-300",
        isLight
          ? "border-[#080808]/14 bg-white hover:border-[#ED1C24]"
          : "border-white/12 bg-[#242424] hover:border-[#ED1C24]",
        className
      )}
    >
      <Link
        href={`/artists/${artist.slug}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#080808]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectPosition }}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-85"
            aria-hidden="true"
          />

          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span className="bg-[#080808]/88 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
              {artist.originCityLabel}
            </span>
            {artist.isDemo ? (
              <span className="bg-[#ED1C24]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                Demo
              </span>
            ) : null}
          </div>

          <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
                {artist.moniker}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-tight tracking-[0.02em] text-white uppercase sm:text-3xl">
                {artist.name}
              </h3>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-[#080808]/80 text-white transition-colors group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <p
            className={cn(
              "line-clamp-3 text-sm leading-relaxed",
              isLight ? "text-[#080808]/75" : "text-[#F5F3F0]/75"
            )}
          >
            {artist.tagline}
          </p>

          <div
            className={cn(
              "mt-5 flex items-center justify-between border-t pt-4 font-mono text-[11px] uppercase tracking-[0.12em]",
              isLight
                ? "border-[#080808]/10 text-[#080808]/70"
                : "border-white/10 text-[#888888]"
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              <Disc3 className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
              {artist.mehfilAppearances} Mehfils
            </span>
            <span className={isLight ? "text-[#080808]" : "text-white"}>
              {artist.genreLabels[0]}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
