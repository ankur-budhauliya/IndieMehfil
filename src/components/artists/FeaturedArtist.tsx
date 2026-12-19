"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Artist } from "@/types";
import { cn } from "@/lib/utils";

interface FeaturedArtistProps {
  artist: Artist;
  className?: string;
}

export function FeaturedArtist({
  artist,
  className,
}: FeaturedArtistProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-sm border border-white/14 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24] lg:min-h-[560px]",
        className
      )}
    >
      <Link
        href={`/artists/${artist.slug}`}
        className="relative flex h-full flex-1 flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
      >
        <div className="absolute inset-0 overflow-hidden bg-[#080808]">
          <Image
            src={artist.image.src}
            alt={artist.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            style={{
              objectPosition: artist.image.objectPosition ?? "50% 30%",
            }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-[#080808]/15"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:p-7">
          <span className="bg-[#080808]/85 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ED1C24] backdrop-blur-xs">
            Featured Artist
          </span>
        </div>

        <div className="relative z-10 mt-auto space-y-4 p-5 sm:p-8">
          <div>
            <h3 className="font-display text-4xl leading-[0.96] tracking-[0.02em] text-white uppercase transition-colors duration-200 group-hover:text-[#FF454B] sm:text-5xl">
              {artist.name}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3F0]/85">
              {artist.verifiedRoleLabel}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#ED1C24]">
              <span>View Artist</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
