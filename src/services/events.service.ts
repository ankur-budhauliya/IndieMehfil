import { envConfig } from "@/config/env";
import { MOCK_EVENTS } from "@/data/events.mock";
import type {
  ApiResponse,
  BookingConfirmation,
  BookingRequest,
  Event,
  EventFilterParams,
  PaginatedResponse,
} from "@/types";
import { ApiClientError, httpClient } from "./http-client";

const MOCK_SNAPSHOT_TIMESTAMP = "2026-12-11T00:00:00.000Z";

function filterMockEvents(filters: EventFilterParams = {}): Event[] {
  const query = filters.search?.trim().toLowerCase() ?? "";

  return MOCK_EVENTS.filter((event) => {
    if (filters.featuredOnly && !event.featured) return false;
    if (filters.city && filters.city !== "all" && event.city !== filters.city) {
      return false;
    }
    if (
      filters.genre &&
      filters.genre !== "all" &&
      event.genre !== filters.genre
    ) {
      return false;
    }
    if (query) {
      const searchable = [
        event.title,
        event.subtitle,
        event.cityLabel,
        event.genreLabel,
        event.venue.name,
        ...event.headlinerNames,
        ...event.soundTags,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => new Date(a.dateIso).getTime() - new Date(b.dateIso).getTime());
}

export const eventsService = {
  async getEvents(
    filters: EventFilterParams = {}
  ): Promise<PaginatedResponse<Event>> {
    if (!envConfig.useMockData) {
      return httpClient.get<PaginatedResponse<Event>>("/events", {
        query: {
          city: filters.city,
          genre: filters.genre,
          search: filters.search,
          featuredOnly: filters.featuredOnly,
          page: filters.page ?? 1,
          pageSize: filters.pageSize ?? 12,
        },
      });
    }

    const filtered = filterMockEvents(filters);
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
      data: filterMockEvents({ featuredOnly: true }),
      timestamp: MOCK_SNAPSHOT_TIMESTAMP,
      source: "mock",
    };
  },

  async getEventBySlug(slug: string): Promise<ApiResponse<Event | null>> {
    if (!envConfig.useMockData) {
      try {
        return await httpClient.get<ApiResponse<Event>>(`/events/${slug}`);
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

    const match = MOCK_EVENTS.find((event) => event.slug === slug) ?? null;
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

    return MOCK_EVENTS.map((event) => event.slug);
  },

  async createBooking(
    payload: BookingRequest
  ): Promise<ApiResponse<BookingConfirmation>> {
    if (!envConfig.useMockData) {
      return httpClient.post<ApiResponse<BookingConfirmation>>(
        "/bookings",
        payload
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 450));

    const event = MOCK_EVENTS.find((item) => item.id === payload.eventId);
    const tier = event?.ticketTiers.find((t) => t.id === payload.tierId);

    if (!event || !tier) {
      throw new ApiClientError({
        status: 404,
        code: "TICKET_TIER_NOT_FOUND",
        message: "Selected event or ticket tier could not be found.",
      });
    }

    const referenceSuffix = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

    return {
      data: {
        bookingReference: `IM-${event.city.slice(0, 3).toUpperCase()}-${referenceSuffix}`,
        eventId: event.id,
        eventTitle: event.title,
        tierName: tier.name,
        quantity: payload.quantity,
        totalAmountInr: tier.priceInr * payload.quantity,
        attendeeName: payload.attendeeName,
        attendeeEmail: payload.attendeeEmail,
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
      },
      message: "Pass reserved successfully.",
      timestamp: new Date().toISOString(),
      source: "mock",
    };
  },
};
