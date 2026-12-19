export type EventStatus = "upcoming" | "past";

export interface EventVenue {
  name: string;
  city: string;
  fullLabel: string;
}

export interface EventTicketing {
  partnerName: string;
  bookingUrl: string;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  presentedBy: string;
  featuring: string[];
  artistSlugs: string[];
  dateIso: string;
  dateLabel: string;
  timeLabel: string;
  venue: EventVenue;
  ticketing: EventTicketing;
  posterImage: string;
  posterAlt: string;
  posterWidth: number;
  posterHeight: number;
  status: EventStatus;
  featured: boolean;
}

export interface PastEventPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
}

export interface EventFilterParams {
  search?: string;
  featuredOnly?: boolean;
  page?: number;
  pageSize?: number;
}
