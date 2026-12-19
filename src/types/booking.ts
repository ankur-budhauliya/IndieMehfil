import type { CityCode, MusicGenre } from "./common";

export interface BookingRequest {
  eventId: string;
  eventSlug: string;
  tierId: string;
  quantity: number;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  specialNotes?: string;
}

export interface BookingConfirmation {
  bookingReference: string;
  eventId: string;
  eventTitle: string;
  tierName: string;
  quantity: number;
  totalAmountInr: number;
  attendeeName: string;
  attendeeEmail: string;
  status: "CONFIRMED" | "PENDING_PAYMENT";
  createdAt: string;
}

export interface NewsletterSubscriptionRequest {
  email: string;
  preferredCity: CityCode;
}

export interface NewsletterSubscriptionResponse {
  subscribed: boolean;
  email: string;
  preferredCity: CityCode;
  message: string;
}

export interface ArtistSubmissionRequest {
  artistName: string;
  contactEmail: string;
  city: Exclude<CityCode, "all">;
  genre: Exclude<MusicGenre, "all">;
  demoUrl: string;
  pitch: string;
}

export interface ArtistSubmissionResponse {
  submissionId: string;
  status: "RECEIVED";
  submittedAt: string;
  message: string;
}
