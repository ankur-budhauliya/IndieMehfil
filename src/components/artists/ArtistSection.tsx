import { ArrowRight } from "lucide-react";
import type { Artist } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { FeaturedArtist } from "./FeaturedArtist";
import { ArtistCard } from "./ArtistCard";

interface ArtistSectionProps {
  artists: Artist[];
}

export function ArtistSection({ artists }: ArtistSectionProps) {
  if (artists.length === 0) {
    return null;
  }

  const [leadArtist, ...secondaryArtists] = artists;
  const additionalArtists = secondaryArtists.slice(0, 3);

  return (
    <SectionContainer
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
              <span className="text-[#ED1C24]">The Music.</span>
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#F5F3F0]/80 sm:text-lg">
              Meet the independent artists who turn ordinary evenings into
              unforgettable musical experiences.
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

      {/* Asymmetrical Editorial Grid: 1 Dominant Featured Artist + 3 Editorial Cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6">
          <FeaturedArtist artist={leadArtist} />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          {additionalArtists.map((artist, idx) => (
            <MotionReveal
              key={artist.id}
              delay={0.06 * (idx + 1)}
              className="flex-1"
            >
              <ArtistCard
                artist={artist}
                variant="editorial"
                indexLabel={`0${idx + 2}`}
                className="h-full"
              />
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Section Footer CTA */}
      <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#888888]">
          Curated Showcase Roster //{" "}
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
