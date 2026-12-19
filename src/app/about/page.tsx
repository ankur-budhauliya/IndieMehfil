import type { Metadata } from "next";
import { editorialService } from "@/services";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BrandButton } from "@/components/common/BrandButton";
import { ArtistSubmissionDialog } from "@/components/artists/ArtistSubmissionDialog";

export const metadata: Metadata = {
  title: "Our Story & Philosophy",
  description:
    "The philosophy and purpose behind IndieMehfil's intimate independent music gatherings.",
};

export default async function AboutPage() {
  const [pillars, aboutContent] = await Promise.all([
    editorialService.getManifestoPillars(),
    editorialService.getAboutContent(),
  ]);

  return (
    <>
      <section className="bg-[#080808] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              <span className="h-2 w-2 rounded-full bg-[#ED1C24]" />
              {aboutContent.eyebrow}
            </span>
            <h1 className="text-hero text-white">
              {aboutContent.headingPrimary}{" "}
              <span className="text-[#ED1C24]">
                {aboutContent.headingHighlight}
              </span>
            </h1>
            <p className="text-lg leading-relaxed text-[#D1CCC7]">
              {aboutContent.leadDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-20 text-[#080808]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Ethos"
            title="How Every Mehfil Feels"
            theme="light"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-sm border border-[#080808]/12 bg-white p-7"
              >
                <span className="font-mono text-sm font-bold text-[#ED1C24]">
                  {pillar.number}
                </span>
                <h2 className="mt-3 font-display text-3xl text-[#080808] uppercase">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#080808]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="host-room" className="bg-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-sm border border-white/15 bg-[#242424] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Collaborate With Us
              </span>
              <h2 className="font-display text-3xl text-white uppercase sm:text-4xl">
                Bring Your Sound or Space to IndieMehfil
              </h2>
              <p className="text-base leading-relaxed text-[#D1CCC7]">
                We collaborate with independent musicians, cultural venues, and
                intimate listening spaces to create memorable musical evenings.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <ArtistSubmissionDialog triggerLabel="Pitch an Act" />
              <BrandButton
                href="/contact?subject=venue-partnership"
                variant="outline-dark"
                size="lg"
              >
                Contact Us
              </BrandButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
