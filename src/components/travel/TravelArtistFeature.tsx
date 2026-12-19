"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Music2 } from "lucide-react";
import type { TravelProjectArtist } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";

interface TravelArtistFeatureProps {
  artist: TravelProjectArtist;
}

export function TravelArtistFeature({ artist }: TravelArtistFeatureProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionContainer
      id="featured-travel-artist"
      surface="midnight"
      className="border-t border-white/12"
      aria-labelledby="travel-featured-artist-heading"
    >
      <div className="overflow-hidden rounded-sm border border-[#D6A64B]/25 bg-[#242424]">
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Artist Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[380px] overflow-hidden bg-[#080808] lg:col-span-5 lg:min-h-[520px]"
          >
            <Image
              src={artist.image.src}
              alt={artist.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              style={{
                objectPosition: artist.image.objectPosition ?? "55% 24%",
              }}
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#242424]/45"
              aria-hidden="true"
            />
          </motion.div>

          {/* Editorial Performer Feature */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:col-span-7 lg:p-14"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 bg-[#080808] px-3.5 py-2">
                <Music2 className="h-3.5 w-3.5 text-[#D6A64B]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6A64B]">
                  {artist.roleLabel}
                </span>
              </div>

              <h2
                id="travel-featured-artist-heading"
                className="font-display text-5xl leading-[0.95] tracking-[0.02em] text-white uppercase sm:text-6xl lg:text-7xl"
              >
                {artist.name}
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-[#E8DFD0]/90 sm:text-lg">
                {artist.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/12 pt-6">
              <span className="font-editorial text-lg italic text-[#D6A64B]">
                Live unplugged · On the road together
              </span>

              <BrandButton
                href={`/artists/${artist.slug}`}
                variant="outline-dark"
                size="lg"
                className="border-[#E8DFD0]/30 hover:border-[#ED1C24]"
              >
                <span>View Artist Profile</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  );
}
