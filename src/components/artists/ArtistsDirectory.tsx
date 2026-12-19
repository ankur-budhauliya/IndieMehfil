"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import type { Artist, CityCode, MusicGenre } from "@/types";
import { siteConfig } from "@/config/site";
import { useArtists } from "@/lib/hooks/useArtists";
import { ArtistCard } from "./ArtistCard";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ArtistsDirectoryProps {
  initialArtists: Artist[];
}

export function ArtistsDirectory({ initialArtists }: ArtistsDirectoryProps) {
  const [city, setCity] = React.useState<CityCode>("all");
  const [genre, setGenre] = React.useState<MusicGenre>("all");
  const [search, setSearch] = React.useState("");

  const { artists, isLoading, error } = useArtists(
    { city, genre, search },
    city === "all" && genre === "all" && search === "" ? initialArtists : []
  );

  const hasFilters = city !== "all" || genre !== "all" || search !== "";

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-white/10 bg-[#242424]/70 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A8A4A0]"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search artist, instrument, or city..."
              aria-label="Search roster artists"
              className="h-11 border-white/15 bg-[#080808] pl-10 text-white placeholder:text-[#A8A4A0] focus-visible:border-[#ED1C24]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.genres.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setGenre(item.code)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                  genre === item.code
                    ? "bg-[#ED1C24] text-white"
                    : "border border-white/10 bg-[#080808] text-[#A8A4A0] hover:border-white/30 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.cities.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setCity(c.code)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  city === c.code
                    ? "bg-white text-[#080808]"
                    : "bg-[#080808]/60 text-[#A8A4A0] hover:bg-[#080808] hover:text-white"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setCity("all");
                setGenre("all");
                setSearch("");
              }}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#ED1C24] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          ) : null}
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-[#ED1C24]/40 bg-[#242424] p-8 text-center text-sm text-[#ED1C24]">
          {error}
        </div>
      ) : isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[460px] animate-pulse rounded-2xl border border-white/10 bg-[#242424]"
            />
          ))}
        </div>
      ) : artists.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#242424] p-12 text-center">
          <p className="font-display text-2xl font-bold text-white">
            No roster artists matched your filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} theme="dark" />
          ))}
        </div>
      )}
    </div>
  );
}
