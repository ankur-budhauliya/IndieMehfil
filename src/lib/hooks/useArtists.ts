"use client";

import { useEffect, useState } from "react";
import { artistsService } from "@/services";
import type { Artist, ArtistFilterParams } from "@/types";

interface UseArtistsState {
  artists: Artist[];
  totalItems: number;
  isLoading: boolean;
  error: string | null;
}

export function useArtists(
  filters: ArtistFilterParams,
  initialArtists: Artist[] = []
): UseArtistsState {
  const [state, setState] = useState<UseArtistsState>({
    artists: initialArtists,
    totalItems: initialArtists.length,
    isLoading: initialArtists.length === 0,
    error: null,
  });

  const { city, genre, search, featuredOnly } = filters;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const res = await artistsService.getArtists({
          city,
          genre,
          search,
          featuredOnly,
        });
        if (!cancelled) {
          setState({
            artists: res.items,
            totalItems: res.totalItems,
            isLoading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error:
              err instanceof Error
                ? err.message
                : "Failed to load independent artists.",
          }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [city, genre, search, featuredOnly]);

  return state;
}
