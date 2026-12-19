import type { CityCode, MusicGenre } from "./common";

export type { MusicGenre };

export interface ArtistImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
}

export interface ArtistTrack {
  id: string;
  title: string;
  duration: string;
  year: number;
  mood: string;
  bpm?: number;
}

export interface SocialLinks {
  instagram?: string;
  spotify?: string;
  bandcamp?: string;
  youtube?: string;
}

export type ArtistSocialLinks = SocialLinks;

export interface Artist {
  id: string;
  slug: string;
  name: string;
  moniker: string;
  originCity: Exclude<CityCode, "all">;
  originCityLabel: string;
  primaryGenre: Exclude<MusicGenre, "all">;
  genres: string[];
  genreLabels: string[];
  featured: boolean;
  isDemo?: boolean;
  image: ArtistImage;
  portraitImage: string;
  portraitAlt: string;
  tagline: string;
  description?: string;
  bio: string;
  pressQuote?: {
    quote: string;
    publication: string;
  };
  mehfilAppearances: number;
  instruments: string[];
  notableTracks: ArtistTrack[];
  upcomingEventSlugs: string[];
  socials: SocialLinks;
}

export interface ArtistFilterParams {
  city?: CityCode;
  genre?: MusicGenre;
  search?: string;
  featuredOnly?: boolean;
}
