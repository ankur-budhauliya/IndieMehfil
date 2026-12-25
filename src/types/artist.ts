import type { MusicGenre } from "./common";

export type { MusicGenre };

export interface ArtistImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
}

export interface SocialLinks {
  instagram?: string;
  spotify?: string;
  bandcamp?: string;
  youtube?: string;
  website?: string;
}

export type ArtistSocialLinks = SocialLinks;

export interface Artist {
  id: string;
  slug: string;
  name: string;
  featured: boolean;
  image: ArtistImage;
  verifiedRoleLabel?: string;
  bio?: string[];
  bioHighlight?: {
    label: string;
    content: string;
  };
  upcomingEventSlugs: string[];
  socials: SocialLinks;
}

export interface ArtistFilterParams {
  search?: string;
  featuredOnly?: boolean;
}
