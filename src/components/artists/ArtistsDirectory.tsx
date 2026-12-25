"use client";

import * as React from "react";
import type { Artist } from "@/types";
import { ArtistCard } from "./ArtistCard";
import { ArtistDetailModal } from "./ArtistDetailModal";

interface ArtistsDirectoryProps {
  initialArtists: Artist[];
}

export function ArtistsDirectory({ initialArtists }: ArtistsDirectoryProps) {
  const [selectedArtist, setSelectedArtist] = React.useState<Artist | null>(
    null
  );
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const handleSelect = React.useCallback(
    (artist: Artist, trigger: HTMLButtonElement | null) => {
      triggerRef.current = trigger;
      setSelectedArtist(artist);
    },
    []
  );

  const handleClose = React.useCallback(() => {
    setSelectedArtist(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger) {
      window.setTimeout(() => {
        trigger.focus();
      }, 30);
    }
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {initialArtists.map((artist) => (
          <ArtistCard
            key={artist.id}
            artist={artist}
            showBio
            onSelect={handleSelect}
          />
        ))}
      </div>

      <ArtistDetailModal artist={selectedArtist} onClose={handleClose} />
    </>
  );
}
