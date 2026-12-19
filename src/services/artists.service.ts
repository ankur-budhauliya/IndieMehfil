import { envConfig } from "@/config/env";
import { ARTISTS as MOCK_ARTISTS } from "@/data/artists";
import type {
  ApiResponse,
  Artist,
  ArtistFilterParams,
  ArtistSubmissionRequest,
  ArtistSubmissionResponse,
  PaginatedResponse,
} from "@/types";
import { ApiClientError, httpClient } from "./http-client";

const MOCK_SNAPSHOT_TIMESTAMP = "2026-12-11T00:00:00.000Z";

function filterMockArtists(filters: ArtistFilterParams = {}): Artist[] {
  const query = filters.search?.trim().toLowerCase() ?? "";

  return MOCK_ARTISTS.filter((artist) => {
    if (filters.featuredOnly && !artist.featured) return false;
    if (
      filters.city &&
      filters.city !== "all" &&
      artist.originCity !== filters.city
    ) {
      return false;
    }
    if (
      filters.genre &&
      filters.genre !== "all" &&
      artist.primaryGenre !== filters.genre
    ) {
      return false;
    }
    if (query) {
      const searchable = [
        artist.name,
        artist.moniker,
        artist.originCityLabel,
        artist.tagline,
        ...artist.genreLabels,
        ...artist.instruments,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) return false;
    }
    return true;
  });
}

export const artistsService = {
  async getArtists(
    filters: ArtistFilterParams = {}
  ): Promise<PaginatedResponse<Artist>> {
    if (!envConfig.useMockData) {
      return httpClient.get<PaginatedResponse<Artist>>("/artists", {
        query: {
          city: filters.city,
          genre: filters.genre,
          search: filters.search,
          featuredOnly: filters.featuredOnly,
        },
      });
    }

    const items = filterMockArtists(filters);
    return {
      items,
      page: 1,
      pageSize: items.length || 12,
      totalItems: items.length,
      totalPages: 1,
      source: "mock",
    };
  },

  async getFeaturedArtists(): Promise<ApiResponse<Artist[]>> {
    if (!envConfig.useMockData) {
      return httpClient.get<ApiResponse<Artist[]>>("/artists/featured");
    }

    return {
      data: filterMockArtists({ featuredOnly: true }),
      timestamp: MOCK_SNAPSHOT_TIMESTAMP,
      source: "mock",
    };
  },

  async getArtistBySlug(slug: string): Promise<ApiResponse<Artist | null>> {
    if (!envConfig.useMockData) {
      try {
        return await httpClient.get<ApiResponse<Artist>>(`/artists/${slug}`);
      } catch (error) {
        if (error instanceof ApiClientError && error.status === 404) {
          return {
            data: null,
            timestamp: new Date().toISOString(),
            source: "api",
          };
        }
        throw error;
      }
    }

    const match = MOCK_ARTISTS.find((artist) => artist.slug === slug) ?? null;
    return {
      data: match,
      timestamp: MOCK_SNAPSHOT_TIMESTAMP,
      source: "mock",
    };
  },

  async getArtistsBySlugs(slugs: string[]): Promise<Artist[]> {
    if (!envConfig.useMockData) {
      const res = await this.getArtists();
      return res.items.filter((artist) => slugs.includes(artist.slug));
    }

    return MOCK_ARTISTS.filter((artist) => slugs.includes(artist.slug));
  },

  async getAllArtistSlugs(): Promise<string[]> {
    if (!envConfig.useMockData) {
      const res = await this.getArtists();
      return res.items.map((item) => item.slug);
    }

    return MOCK_ARTISTS.map((artist) => artist.slug);
  },

  async submitArtistApplication(
    payload: ArtistSubmissionRequest
  ): Promise<ApiResponse<ArtistSubmissionResponse>> {
    if (!envConfig.useMockData) {
      return httpClient.post<ApiResponse<ArtistSubmissionResponse>>(
        "/artists/submissions",
        payload
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 450));

    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    return {
      data: {
        submissionId: `SUB-${code}`,
        status: "RECEIVED",
        submittedAt: new Date().toISOString(),
        message:
          "Your live session demo has been queued for our city listening panel.",
      },
      timestamp: new Date().toISOString(),
      source: "mock",
    };
  },
};
