import type { Metadata } from "next";
import { artistsService } from "@/services";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ArtistsDirectory } from "@/components/artists/ArtistsDirectory";
import { SubmitActSection } from "@/components/sections/SubmitActSection";

export const metadata: Metadata = {
  title: "Independent Artists Roster",
  description:
    "Explore the songwriters, post-rock quartets, neo-ghazal ensembles, and modular synthesists performing at IndieMehfil.",
};

export default async function ArtistsPage() {
  const res = await artistsService.getArtists();

  return (
    <>
      <section className="bg-[#080808] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Curated Roster"
            title="Independent Artists"
            description="Every artist on IndieMehfil brings original repertoire crafted for quiet, attentive rooms."
            theme="dark"
            className="mb-12"
          />

          <ArtistsDirectory initialArtists={res.items} />
        </div>
      </section>

      <div id="submit-act">
        <SubmitActSection />
      </div>
    </>
  );
}
