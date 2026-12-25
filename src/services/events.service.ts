import { envConfig } from "@/config/env";
import {
  ALL_EVENTS,
  PAST_EVENTS,
  PAST_EVENT_ARCHIVE,
  UPCOMING_EVENTS,
} from "@/data/events";
import type {
  ApiResponse,
  Event,
  EventFilterParams,
  PaginatedResponse,
  PastEventPhoto,
} from "@/types";
import { ApiClientError, httpClient } from "./http-client";

const MOCK_SNAPSHOT_TIMESTAMP = "2026-12-19T00:00:00.000Z";

function filterEvents(filters: EventFilterParams = {}): Event[] {
  const query = filters.search?.trim().toLowerCase() ?? "";

  return UPCOMING_EVENTS.filter((event) => {
    if (filters.featuredOnly && !event.featured) return false;
    if (query) {
      const searchable = [
        event.title,
        event.presentedBy,
        event.venue.fullLabel,
        ...event.featuring,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) return false;
    }
    return true;
  }).sort(
    (a, b) => new Date(a.dateIso).getTime() - new Date(b.dateIso).getTime()
  );
}

export const eventsService = {
  async getEvents(
    filters: EventFilterParams = {}
  ): Promise<PaginatedResponse<Event>> {
    if (!envConfig.useMockData) {
      return httpClient.get<PaginatedResponse<Event>>("/events", {
        query: {
          search: filters.search,
          featuredOnly: filters.featuredOnly,
          page: filters.page ?? 1,
          pageSize: filters.pageSize ?? 12,
        },
      });
    }

    const filtered = filterEvents(filters);
    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? 12;
    const startIndex = (page - 1) * pageSize;
    const items = filtered.slice(startIndex, startIndex + pageSize);

    return {
      items,
      page,
      pageSize,
      totalItems: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
      source: "mock",
    };
  },

  async getFeaturedEvents(): Promise<ApiResponse<Event[]>> {
    if (!envConfig.useMockData) {
      return httpClient.get<ApiResponse<Event[]>>("/events/featured");
    }

    return {
      data: filterEvents({ featuredOnly: true }),
      timestamp: MOCK_SNAPSHOT_TIMESTAMP,
      source: "mock",
    };
  },

  async getPastEvents(): Promise<Event[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<Event[]>("/events/past");
    }

    return [...PAST_EVENTS].sort(
      (a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime()
    );
  },

  async getPastEventArchive(): Promise<PastEventPhoto[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<PastEventPhoto[]>("/events/archive");
    }

    return PAST_EVENT_ARCHIVE;
  },

  async getEventBySlug(slug: string): Promise<ApiResponse<Event | null>> {
    if (!envConfig.useMockData) {
      try {
        return await httpClient.get<ApiResponse<Event>>(`/events/${slug}`);
      } catch (error) {
        if (error instanceof ApiClientError && error.status === 404) {
          return {
            data: null,
            timestamp: MOCK_SNAPSHOT_TIMESTAMP,
            source: "api",
          };
        }
        throw error;
      }
    }

    const match = ALL_EVENTS.find((event) => event.slug === slug) ?? null;
    return {
      data: match,
      timestamp: MOCK_SNAPSHOT_TIMESTAMP,
      source: "mock",
    };
  },

  async getAllEventSlugs(): Promise<string[]> {
    if (!envConfig.useMockData) {
      const res = await this.getEvents({ pageSize: 100 });
      return res.items.map((item) => item.slug);
    }

    return ALL_EVENTS.map((event) => event.slug);
  },
};
