"use client";

import { useEffect, useState } from "react";
import { eventsService } from "@/services";
import type { Event, EventFilterParams } from "@/types";

interface UseEventsState {
  events: Event[];
  totalItems: number;
  isLoading: boolean;
  error: string | null;
}

export function useEvents(
  filters: EventFilterParams,
  initialEvents: Event[] = []
): UseEventsState {
  const [state, setState] = useState<UseEventsState>({
    events: initialEvents,
    totalItems: initialEvents.length,
    isLoading: initialEvents.length === 0,
    error: null,
  });

  const { city, genre, search, featuredOnly } = filters;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const res = await eventsService.getEvents({
          city,
          genre,
          search,
          featuredOnly,
        });
        if (!cancelled) {
          setState({
            events: res.items,
            totalItems: res.totalItems,
            isLoading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error:
              err instanceof Error
                ? err.message
                : "Failed to load mehfil events.",
          }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [city, genre, search, featuredOnly]);

  return state;
}
