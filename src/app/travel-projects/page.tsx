import type { Metadata } from "next";
import { travelService } from "@/services";
import { TravelHero } from "@/components/travel/TravelHero";
import { TravelIntroSection } from "@/components/travel/TravelIntroSection";
import { SpitiCircuitFeature } from "@/components/travel/SpitiCircuitFeature";
import { DestinationGallerySection } from "@/components/travel/DestinationGallerySection";
import { MusicExperienceSection } from "@/components/travel/MusicExperienceSection";
import { TravelArtistFeature } from "@/components/travel/TravelArtistFeature";
import { TravelMemoriesGallery } from "@/components/travel/TravelMemoriesGallery";
import { TravelFinalCta } from "@/components/travel/TravelFinalCta";

export const metadata: Metadata = {
  title: "Travel Projects — Where Every Journey Finds Its Rhythm",
  description:
    "Explore IndieMehfil Travel Projects—artist-led musical journeys across coastlines, forests, heritage destinations, and mountain passes, featuring Spiti Circuit.",
};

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
