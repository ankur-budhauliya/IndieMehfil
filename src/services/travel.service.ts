import { envConfig } from "@/config/env";
import { TRAVEL_PROJECTS_CONTENT } from "@/data/travel";
import type { TravelProjectsContent } from "@/types";
import { httpClient } from "./http-client";

export const travelService = {
  async getTravelProjectsContent(): Promise<TravelProjectsContent> {
    if (!envConfig.useMockData) {
      return httpClient.get<TravelProjectsContent>("/travel-projects");
    }
    return TRAVEL_PROJECTS_CONTENT;
  },
};
