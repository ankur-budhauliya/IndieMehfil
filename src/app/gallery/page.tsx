import type { Metadata } from "next";
import { galleryService } from "@/services";
import { GallerySection } from "@/components/gallery/GallerySection";

export const metadata: Metadata = {
  title: "Gallery — Moments at IndieMehfil",
  description:
    "Original photographs from IndieMehfil live performances, intimate audiences, backstage moments, and musical gatherings.",
};

export default async function GalleryPage() {
  const items = await galleryService.getGalleryItems();

  return (
    <GallerySection
      items={items}
      showViewAll={false}
      enableMosaic={false}
    />
  );
}
