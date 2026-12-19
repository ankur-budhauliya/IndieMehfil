import type { Metadata } from "next";
import { artistsService } from "@/services";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ArtistsDirectory } from "@/components/artists/ArtistsDirectory";
import { SubmitActSection } from "@/components/sections/SubmitActSection";

export const metadata: Metadata = {
  title: "Artists — IndieMehfil",
  description:
    "Meet the independent artists who bring every IndieMehfil gathering to life.",
};

export default async function ArtistsPage() {
  const res = await artistsService.getArtists();

  return (
    <>
      <SectionContainer surface="midnight">
        <SectionHeader
          eyebrow="Meet the Artists"
          title="The Voices Behind The Mehfils"
          description="Meet the independent artists who bring every IndieMehfil gathering to life."
          theme="dark"
          className="mb-12"
        />

        <ArtistsDirectory initialArtists={res.items} />
      </SectionContainer>

      <SubmitActSection />
    </>
  );
}
