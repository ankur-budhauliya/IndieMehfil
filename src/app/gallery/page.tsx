import type { Metadata } from "next";
import { galleryService } from "@/services";
import { buildPageMetadata } from "@/lib/seo";
import { GallerySection } from "@/components/gallery/GallerySection";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery — Live IndieMehfil Moments & Concert Photography",
  description:
    "Explore original concert photography from IndieMehfil live music performances, intimate audiences, backstage moments, and musical gatherings.",
  path: "/gallery",
  image: "/images/web/IMG_9589.jpg",
  imageAlt: "IndieMehfil artists and listeners gathered on woven rugs after an acoustic show",
});

export default async function GalleryPage() {
  const items = await galleryService.getGalleryItems();

  return (
    <GallerySection
      items={items}
      showViewAll={false}
      enableMosaic={false}
      enableMasonry
      headingAs="h1"
    />
  );
}
