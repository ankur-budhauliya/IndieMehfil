import { ArrowRight } from "lucide-react";
import type { Artist } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { ArtistCard } from "./ArtistCard";

interface ArtistSectionProps {
  artists: Artist[];
}

export function ArtistSection({ artists }: ArtistSectionProps) {
  if (artists.length === 0) {
    return null;
  }

  return (
    <SectionContainer
      id="featured-artists"
      surface="midnight"
      className="border-t border-white/12"
      aria-labelledby="featured-artists-heading"
    >
      <MotionReveal>
        <div className="flex flex-col gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                aria-hidden="true"
              />
              <span className="label-eyebrow text-[#888888]">
                Meet the Artists
              </span>
            </div>

            <h2
              id="featured-artists-heading"
              className="heading-section text-white"
            >
              The Voices Behind{" "}
              <span className="text-[#ED1C24]">The Mehfils</span>
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#F5F3F0]/80 sm:text-lg">
              Meet the independent artists who bring every IndieMehfil gathering
              to life.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ED1C24]">
              <span className="h-[1px] w-6 bg-[#ED1C24]" aria-hidden="true" />
              <span>Independent. Original. Unfiltered.</span>
            </p>
          </div>
        </div>
      </MotionReveal>

      {/* Balanced 4-Column Roster Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} showBio />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#888888]">
          Official Roster {"//"}{" "}
          <span className="text-white">Independent. Original. Unfiltered.</span>
        </p>

        <BrandButton href="/artists" variant="primary" size="lg">
          <span>Discover All Artists</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </BrandButton>
      </div>
    </SectionContainer>
  );
}
