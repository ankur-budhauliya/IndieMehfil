import type { MetadataRoute } from "next";
import { artistsService, eventsService } from "@/services";
import { buildCanonicalUrl } from "@/lib/seo";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/events", changeFrequency: "weekly", priority: 0.9 },
  { path: "/artists", changeFrequency: "weekly", priority: 0.9 },
  { path: "/travel-projects", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [eventSlugs, artistSlugs] = await Promise.all([
    eventsService.getAllEventSlugs(),
    artistsService.getAllArtistSlugs(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildCanonicalUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const eventEntries: MetadataRoute.Sitemap = eventSlugs.map((slug) => ({
    url: buildCanonicalUrl(`/events/${slug}`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const artistEntries: MetadataRoute.Sitemap = artistSlugs.map((slug) => ({
    url: buildCanonicalUrl(`/artists/${slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...eventEntries, ...artistEntries];
}
