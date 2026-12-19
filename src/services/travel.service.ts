import { envConfig } from "@/config/env";
import { TRAVEL_PAGE_DATA, TRAVEL_PROJECTS_CONTENT } from "@/data/travel";
import type { TravelPageData, TravelProjectsContent } from "@/types";
import { httpClient } from "./http-client";

export const travelService = {
  async getTravelProjectsContent(): Promise<TravelProjectsContent> {
    if (!envConfig.useMockData) {
      return httpClient.get<TravelProjectsContent>("/travel-projects");
    }
    return TRAVEL_PROJECTS_CONTENT;
  },

  async getTravelPageData(): Promise<TravelPageData> {
    if (!envConfig.useMockData) {
      return httpClient.get<TravelPageData>("/travel-projects/details");
    }
    return TRAVEL_PAGE_DATA;
  },
};
