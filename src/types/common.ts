export type CityCode =
  | "all"
  | "mumbai"
  | "delhi"
  | "bengaluru"
  | "jaipur"
  | "pune"
  | "goa";

export type MusicGenre =
  | "all"
  | "indie-folk"
  | "synth-pop"
  | "post-rock"
  | "electronic"
  | "neo-ghazal"
  | "acoustic";

export type SortOrder = "date-asc" | "date-desc" | "price-asc" | "price-desc";

export interface ApiResponse<T> {
  data: T;
  message?: string;
  timestamp: string;
  source: "mock" | "api";
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  source: "mock" | "api";
}

export interface ApiErrorPayload {
  status: number;
  code: string;
  message: string;
  details?: Record<string, string[]>;
  timestamp?: string;
}
