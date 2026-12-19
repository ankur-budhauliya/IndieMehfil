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
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#242424] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div
              className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#ED1C24]/25 blur-[110px]"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                  <span className="h-2 w-2 rounded-full bg-[#ED1C24]" />
                  Open Call // Season 04
                </span>
                <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Bring Your Sound to an Attentive Room.
                </h2>
                <p className="text-base leading-relaxed text-[#D1CCC7]">
                  Whether you perform stripped-back folk, Urdu synth-pop, or
                  live hardware electronics, pitch a 45-minute mehfil set. No
                  pay-to-play, fair 85% door split, and curated audio support.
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
