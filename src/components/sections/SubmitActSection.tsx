import Image from "next/image";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { ArtistSubmissionDialog } from "@/components/artists/ArtistSubmissionDialog";

export function SubmitActSection() {
  return (
    <section
      id="collaborate"
      className="border-t border-white/12 bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-sm border border-white/15 bg-[#141414] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <Image
                src="/images/DSC_0026.JPG"
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-[50%_46%] opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/85 to-[#080808]/75" />
            </div>

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                  <span className="h-2 w-2 rounded-full bg-[#ED1C24]" />
                  Collaborate With Us
                </span>
                <h2 className="heading-section text-white">
                  Bring Your Sound to an Attentive Room.
                </h2>
                <p className="text-base leading-relaxed text-[#D1CCC7]">
                  Artists, venues, and cultural partners—reach out to share
                  music or host an upcoming intimate IndieMehfil gathering.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <ArtistSubmissionDialog />
                <BrandButton
                  href="/contact?subject=venue-partnership"
                  variant="outline-dark"
                  size="lg"
                >
                  Collaborate With Us
                </BrandButton>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
