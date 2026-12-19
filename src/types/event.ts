import type { CityCode, MusicGenre } from "./common";

export type EventStatus = "upcoming" | "selling-fast" | "sold-out" | "past";

export interface Venue {
  id: string;
  name: string;
  neighborhood: string;
  city: Exclude<CityCode, "all">;
  cityLabel: string;
  address: string;
  capacity: number;
  acousticProfile: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  availableSeats: number;
  maxPerOrder: number;
  perks: string[];
}

export interface EventScheduleItem {
  time: string;
  title: string;
  artistName?: string;
  notes?: string;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  edition: string;
  genre: Exclude<MusicGenre, "all">;
  genreLabel: string;
  city: Exclude<CityCode, "all">;
  cityLabel: string;
  dateIso: string;
  doorsOpen: string;
  endTime: string;
  status: EventStatus;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  venue: Venue;
  artistSlugs: string[];
  headlinerNames: string[];
  startingPriceInr: number;
  totalCapacity: number;
  seatsRemaining: number;
  soundTags: string[];
  description: string;
  curatorsNote: string;
  ticketTiers: TicketTier[];
  schedule: EventScheduleItem[];
}

export interface EventFilterParams {
  city?: CityCode;
  genre?: MusicGenre;
  search?: string;
  featuredOnly?: boolean;
  page?: number;
  pageSize?: number;
}
