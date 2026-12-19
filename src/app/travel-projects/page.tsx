import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarClock, Compass, MapPin } from "lucide-react";
import { travelService } from "@/services";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";

export const metadata: Metadata = {
  title: "Travel Projects — Musical Journeys & Destination Gatherings",
  description:
    "IndieMehfil Travel Projects explores artist-led journeys, acoustic retreats, and destination listening circles.",
};

export default async function TravelProjectsPage() {
  const content = await travelService.getTravelProjectsContent();

  return (
    <>
      {/* Editorial Intro Hero */}
      <section className="relative overflow-hidden bg-[#080808] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/IMG_0076.JPG"
            alt="Outdoor IndieMehfil acoustic performance around campfires at night"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/65 to-[#080808]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/50 via-transparent to-[#080808]" />
        </div>

        <div className="container-editorial relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#ED1C24]" aria-hidden="true" />
              <span className="label-eyebrow text-[#F5F3F0]">
                {content.eyebrow}
              </span>
            </div>

            <h1 className="text-hero text-white">
              {content.headingPrimary}{" "}
              <span className="text-[#ED1C24]">{content.headingHighlight}</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#F5F3F0]/90 sm:text-xl">
              {content.intro}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <BrandButton
                href="/contact?subject=travel-projects"
                variant="primary"
                size="lg"
              >
                <span>Enquire About Travel Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
              <BrandButton href="#upcoming-journeys" variant="outline-dark" size="lg">
                <span>Departure Status</span>
              </BrandButton>
            </div>
          </div>
        </div>
      </section>

      {/* Music & Travel Storytelling Band (Off-White Contrast) */}
      <SectionContainer surface="offwhite">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            <span className="label-eyebrow text-[#ED1C24]">
              Music &amp; Travel Storytelling
            </span>
            <h2 className="heading-section text-[#080808]">
              {content.storyTitle}
            </h2>
            <blockquote className="border-l-2 border-[#ED1C24] pl-5 font-editorial text-xl italic text-[#080808] sm:text-2xl">
              “{content.storyQuote}”
            </blockquote>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {content.storyBody.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#080808]/80 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Featured Experience Formats & Destination Structure */}
      <SectionContainer surface="midnight">
        <MotionReveal>
          <div className="flex flex-col gap-4 border-b border-white/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <span className="label-eyebrow text-[#ED1C24]">
                Experience Formats
              </span>
              <h2 className="heading-section text-white">
                How We Travel With Music
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#888888]">
              Concept Showcase // Details Announced Per Edition
            </span>
          </div>
        </MotionReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {content.formats.map((format) => (
            <article
              key={format.id}
              className="card-editorial flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080808]">
                <Image
                  src={format.image.src}
                  alt={format.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{
                    objectPosition: format.image.objectPosition ?? "50% 45%",
                  }}
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-[#080808]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#ED1C24]">
                    {format.formatLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs text-[#888888]">
                    <span className="text-[#ED1C24]">{format.code}</span>
                    <span>{format.statusLabel}</span>
                  </div>
                  <h3 className="font-display text-2xl tracking-[0.02em] text-white uppercase">
                    {format.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F5F3F0]/80">
                    {format.summary}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs text-[#888888]">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ED1C24]"
                    aria-hidden="true"
                  />
                  <span>{format.destinationNote}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>

      {/* Past Travel Moments & Tasteful Empty Upcoming State */}
      <SectionContainer
        id="upcoming-journeys"
        surface="charcoal"
        className="border-t border-white/12"
      >
        <div className="space-y-14">
          <div className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <span className="label-eyebrow text-[#ED1C24]">
                  Visual Field Notes
                </span>
                <h2 className="heading-section text-white">
                  Past Outdoor &amp; Travel Gatherings
                </h2>
              </div>
              <Compass className="h-6 w-6 text-[#ED1C24]" aria-hidden="true" />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {content.pastMoments.map((moment) => (
                <figure
                  key={moment.id}
                  className="overflow-hidden rounded-sm border border-white/12 bg-[#080808]"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={moment.src}
                      alt={moment.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="space-y-1.5 p-5">
                    <h3 className="font-display text-xl tracking-[0.02em] text-white uppercase">
                      {moment.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#888888]">
                      {moment.description}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-white/15 bg-[#080808] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  Upcoming Travel Departures
                </span>
                <h3 className="font-display text-3xl text-white uppercase sm:text-4xl">
                  {content.emptyUpcomingNotice.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F3F0]/80 sm:text-base">
                  {content.emptyUpcomingNotice.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <BrandButton
                  href="/contact?subject=travel-projects"
                  variant="primary"
                  size="lg"
                >
                  <span>Enquire for Future Journeys</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BrandButton>
                <BrandButton href="/events" variant="outline-dark" size="lg">
                  <span>View City Mehfils</span>
                </BrandButton>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
