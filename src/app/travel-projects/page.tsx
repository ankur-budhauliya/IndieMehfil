import type { Metadata } from "next";
import { travelService } from "@/services";
import { buildPageMetadata } from "@/lib/seo";
import { TravelHero } from "@/components/travel/TravelHero";
import { TravelIntroSection } from "@/components/travel/TravelIntroSection";
import { SpitiCircuitFeature } from "@/components/travel/SpitiCircuitFeature";
import { DestinationGallerySection } from "@/components/travel/DestinationGallerySection";
import { MusicExperienceSection } from "@/components/travel/MusicExperienceSection";
import { TravelArtistFeature } from "@/components/travel/TravelArtistFeature";
import { TravelMemoriesGallery } from "@/components/travel/TravelMemoriesGallery";
import { TravelFinalCta } from "@/components/travel/TravelFinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "Travel Projects — Musical Travel Experiences & Spiti Circuit",
  description:
    "Experience IndieMehfil Travel Projects—artist-led musical travel experiences combining independent live music sessions with coastlines, forests, heritage destinations, and Spiti Valley.",
  path: "/travel-projects",
  image: "/images/travel/env-coastal-sunset.jpg",
  imageAlt:
    "Travellers and independent musician sharing an acoustic sunset gathering overlooking the ocean",
});

export default async function TravelProjectsPage() {
  const data = await travelService.getTravelPageData();
  const primaryProject = data.featuredProjects[0];
  const primaryFeaturedArtist = primaryProject?.featuredArtists[0];

  return (
    <>
      <TravelHero hero={data.hero} />

      <TravelIntroSection intro={data.intro} />

      <div id="featured-projects">
        {data.featuredProjects.map((project) => (
          <SpitiCircuitFeature key={project.id} project={project} />
        ))}
      </div>

      <DestinationGallerySection section={data.destinationsSection} />

      <MusicExperienceSection section={data.musicExperienceSection} />

      {primaryFeaturedArtist ? (
        <TravelArtistFeature artist={primaryFeaturedArtist} />
      ) : null}

      <TravelMemoriesGallery section={data.memoriesSection} />

      <TravelFinalCta cta={data.finalCta} />
    </>
  );
}
