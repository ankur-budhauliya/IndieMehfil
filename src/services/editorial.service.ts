import { envConfig } from "@/config/env";
import { ABOUT_CONTENT, type AboutContent } from "@/data/about";
import { MANIFESTO_PILLARS, type ManifestoPillar } from "@/data/editorial.mock";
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
};
