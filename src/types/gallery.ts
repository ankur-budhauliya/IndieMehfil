export const GALLERY_CATEGORIES = [
  "ALL MOMENTS",
  "LIVE PERFORMANCES",
  "THE CROWD",
  "BACKSTAGE",
  "MEHFIL MOMENTS",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export type GalleryFilterCategory = Exclude<GalleryCategory, "ALL MOMENTS">;

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryFilterCategory;
  image: GalleryImage;
  caption: string;
  momentLabel: string;
  homepageFeatured?: boolean;
  span?: "dominant" | "tall" | "wide" | "standard";
}
