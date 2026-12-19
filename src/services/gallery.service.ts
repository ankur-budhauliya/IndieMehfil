import { envConfig } from "@/config/env";
import { GALLERY_ITEMS, HOMEPAGE_GALLERY_ITEMS } from "@/data/gallery";
import type { GalleryCategory, GalleryItem } from "@/types";
import { httpClient } from "./http-client";

export const galleryService = {
  async getGalleryItems(category?: GalleryCategory): Promise<GalleryItem[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<GalleryItem[]>("/gallery", {
        query: {
          category:
            category && category !== "ALL MOMENTS" ? category : undefined,
        },
      });
    }

    if (!category || category === "ALL MOMENTS") {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === category);
  },

  async getHomepageGalleryItems(): Promise<GalleryItem[]> {
    if (!envConfig.useMockData) {
      return httpClient.get<GalleryItem[]>("/gallery/featured");
    }
    return HOMEPAGE_GALLERY_ITEMS;
  },
};
