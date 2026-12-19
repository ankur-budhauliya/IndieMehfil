"use client";

import type { Artist } from "@/types";
import { ArtistCard } from "./ArtistCard";

interface ArtistsDirectoryProps {
  initialArtists: Artist[];
}

export function ArtistsDirectory({ initialArtists }: ArtistsDirectoryProps) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3">
      {initialArtists.map((artist) => (
        <ArtistCard key={artist.id} artist={artist} />
      ))}
    </div>
  );
}
