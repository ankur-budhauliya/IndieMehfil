import type { Metadata } from "next";
import { editorialService } from "@/services";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BrandButton } from "@/components/common/BrandButton";
import { ArtistSubmissionDialog } from "@/components/artists/ArtistSubmissionDialog";

export const metadata: Metadata = {
  title: "Our Ethos & Acoustic Manifesto",
  description:
    "How IndieMehfil builds intimate, artist-first listening rooms across India.",
};

export default async function AboutPage() {
  const [pillars, chapters] = await Promise.all([
    editorialService.getManifestoPillars(),
    editorialService.getCityChapters(),
  ]);

  return (
    <>
      <section className="bg-[#080808] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              <span className="h-2 w-2 rounded-full bg-[#ED1C24]" />
              The IndieMehfil Collective
            </span>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl">
              Built for Musicians Who Deserve Real Silence.
            </h1>
            <p className="text-lg leading-relaxed text-[#D1CCC7]">
              Too many independent gigs are buried beneath blender noise, club
              curfews, and opaque promoter cuts. IndieMehfil reimagines the
              traditional mehfil for modern independent music—pairing
              acoustically tuned heritage rooms with transparent artist economics.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-20 text-[#080808]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Three Commitments"
            title="How Every Room Operates"
            theme="light"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-[#080808]/12 bg-white p-7"
              >
                <span className="font-mono text-sm font-bold text-[#ED1C24]">
                  {pillar.number}
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold">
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
          <div className="grid gap-10 rounded-3xl border border-white/15 bg-[#242424] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Host a Listening Room
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                Have a Courtyard, Studio, or Warehouse Loft?
              </h2>
              <p className="text-base leading-relaxed text-[#D1CCC7]">
                We partner with architectural spaces across{" "}
                {chapters.map((c) => c.city).join(", ")} and beyond. Our audio
                engineers bring portable horn speakers, acoustic treatment, and
                ticketing so you can host an unforgettable 80-to-180 seat
                evening.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <ArtistSubmissionDialog triggerLabel="Pitch an Act" />
              <BrandButton href="/events" variant="outline-dark" size="lg">
                Browse Active Rooms
              </BrandButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
