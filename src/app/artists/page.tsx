import type { Metadata } from "next";
import { artistsService } from "@/services";
import { buildPageMetadata } from "@/lib/seo";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ArtistsDirectory } from "@/components/artists/ArtistsDirectory";
import { SubmitActSection } from "@/components/sections/SubmitActSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Artists — Independent Musicians of IndieMehfil",
  description:
    "Meet the independent artists, singers, and musicians bringing IndieMehfil's intimate live music concerts and musical mehfils to life.",
  path: "/artists",
  image: "/images/artists/mrinal-sippy.jpg",
  imageAlt: "Portrait photograph of independent musician Mrinal Sippy",
});

export default async function ArtistsPage() {
  const res = await artistsService.getArtists();

  return (
    <>
      <SectionContainer surface="midnight">
        <SectionHeader
          eyebrow="Meet the Artists"
          title="The Voices Behind The Mehfils"
          description="Meet the independent artists who bring every IndieMehfil gathering to life."
          as="h1"
          theme="dark"
          className="mb-12"
        />

        <ArtistsDirectory initialArtists={res.items} />
      </SectionContainer>

      <SubmitActSection />
    </>
  );
}
