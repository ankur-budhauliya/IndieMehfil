import { envConfig } from "@/config/env";
import { ABOUT_CONTENT, type AboutContent } from "@/data/about";
import {
  CITY_CHAPTERS,
  MANIFESTO_PILLARS,
  type CityChapter,
  type ManifestoPillar,
} from "@/data/editorial.mock";
import { httpClient } from "./http-client";

export const editorialService = {
  async getAboutContent(): Promise<AboutContent> {
    if (!envConfig.useMockData) {
      return httpClient.get<AboutContent>("/editorial/about");
    }
    return ABOUT_CONTENT;
  },

  async getManifestoPillars(): Promise<ManifestoPillar[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<ManifestoPillar[]>("/editorial/manifesto");
    }
    return MANIFESTO_PILLARS;
  },

  async getCityChapters(): Promise<CityChapter[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<CityChapter[]>("/editorial/chapters");
    }
    return CITY_CHAPTERS;
  },
};
