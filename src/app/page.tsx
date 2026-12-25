import type { Metadata } from "next";
import {
  artistsService,
  editorialService,
  eventsService,
  galleryService,
  travelService,
} from "@/services";
import {
  SEO_DEFAULTS,
  buildMusicEventSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { FeaturedEventsSection } from "@/components/sections/FeaturedEventsSection";
import { TravelProjectsSection } from "@/components/travel/TravelProjectsSection";
import { ArtistSection } from "@/components/artists/ArtistSection";
import { GallerySection } from "@/components/gallery/GallerySection";
import { SubmitActSection } from "@/components/sections/SubmitActSection";

export const metadata: Metadata = buildPageMetadata({
  title: SEO_DEFAULTS.homeTitle,
  description: SEO_DEFAULTS.homeDescription,
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [
    aboutContent,
    featuredEventsRes,
    travelContent,
    artistsRes,
    galleryItems,
  ] = await Promise.all([
    editorialService.getAboutContent(),
    eventsService.getFeaturedEvents(),
    travelService.getTravelProjectsContent(),
    artistsService.getArtists(),
    galleryService.getHomepageGalleryItems(),
  ]);

  const featuredEvents = featuredEventsRes.data;
  const allArtists = artistsRes.items;

  return (
    <>
      {featuredEvents.map((event) => (
        <JsonLd key={event.id} data={buildMusicEventSchema(event)} />
      ))}

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Our Story (immediately after Hero) */}
      <div id="after-hero">
        <AboutSection content={aboutContent} />
      </div>

      {/* 3. Upcoming Events (immediately after Our Story) */}
      <FeaturedEventsSection
        events={featuredEvents}
        artists={allArtists}
      />

      {/* 4. Travel Projects (immediately after Events) */}
      <TravelProjectsSection content={travelContent} />

      {/* 5. Featured Artists (immediately after Travel Projects) */}
      <ArtistSection artists={allArtists} />

      {/* 6. Gallery / Past Events */}
      <GallerySection items={galleryItems} />

      {/* 7. Collaborate With Us */}
      <SubmitActSection />
    </>
  );
}
