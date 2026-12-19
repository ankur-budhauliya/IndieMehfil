export interface NewsletterSubscriptionRequest {
  email: string;
}

export interface NewsletterSubscriptionResponse {
  subscribed: boolean;
  email: string;
  message: string;
}

export interface ArtistSubmissionRequest {
  artistName: string;
  contactEmail: string;
  city: string;
  genre: string;
  demoUrl: string;
  pitch: string;
}

export interface ArtistSubmissionResponse {
  submissionId: string;
  status: "RECEIVED";
  submittedAt: string;
  message: string;
}
