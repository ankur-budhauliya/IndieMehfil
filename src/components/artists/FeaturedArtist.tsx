"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Artist } from "@/types";
import { cn } from "@/lib/utils";

interface FeaturedArtistProps {
  artist: Artist;
  className?: string;
}

export function FeaturedArtist({ artist, className }: FeaturedArtistProps) {
  const prefersReducedMotion = useReducedMotion();
  const verifiedSocials = Object.entries(artist.socials).filter(([, url]) =>
    Boolean(url)
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-sm border border-white/14 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24] lg:min-h-[640px]",
        className
      )}
    >
      <Link
        href={`/artists/${artist.slug}`}
        className="relative flex h-full flex-1 flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
      >
        {/* Full-bleed Portrait Photography */}
        <div className="absolute inset-0 overflow-hidden bg-[#080808]">
          <Image
            src={artist.image.src}
            alt={artist.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            style={{
              objectPosition: artist.image.objectPosition ?? "50% 25%",
            }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-[#080808]/20"
            aria-hidden="true"
          />
        </div>

        {/* Top Editorial Meta */}
        <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:p-7">
          <div className="inline-flex items-center gap-2.5 bg-[#080808]/85 px-3 py-1.5 backdrop-blur-xs">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ED1C24]">
              01 // Spotlight
            </span>
            {artist.isDemo ? (
              <span className="border-l border-white/20 pl-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888]">
                Demo Profile
              </span>
            ) : null}
          </div>

          <span className="bg-[#080808]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-xs">
            {artist.originCityLabel}
          </span>
        </div>

        {/* Bottom Editorial Lockup */}
        <div className="relative z-10 mt-auto space-y-4 p-5 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {artist.genres.map((genre) => (
              <span
                key={genre}
                className="border border-white/20 bg-[#080808]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F3F0]"
              >
                {genre}
              </span>
            ))}
          </div>

          <div>
            <h3 className="font-display text-4xl leading-[0.96] tracking-[0.02em] text-white uppercase transition-colors duration-200 group-hover:text-[#FF454B] sm:text-5xl">
              {artist.name}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5F3F0]/85 sm:text-base">
              {artist.description ?? artist.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#ED1C24]">
              <span>Read Spotlight</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>

            {verifiedSocials.length > 0 ? (
              <div className="flex items-center gap-3">
                {verifiedSocials.map(([platform]) => (
                  <span
                    key={platform}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888]"
                  >
                    <span>{platform}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                {artist.mehfilAppearances} Mehfil Sessions
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
