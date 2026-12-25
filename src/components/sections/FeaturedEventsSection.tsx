import { ArrowRight } from "lucide-react";
import type { Artist, Event } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { FeaturedEventCard } from "@/components/events/FeaturedEventCard";

interface FeaturedEventsSectionProps {
  events: Event[];
  artists?: Artist[];
}

export function FeaturedEventsSection({
  events,
  artists = [],
}: FeaturedEventsSectionProps) {
  const nextEvent = events[0];

  return (
    <SectionContainer
      id="upcoming-events"
      surface="midnight"
      className="border-t border-white/12"
      aria-labelledby="upcoming-events-heading"
    >
      <MotionReveal>
        <SectionHeader
          eyebrow="Upcoming Events"
          title="Next Mehfil"
          description="Confirmed live musical sessions will be announced here."
          actionHref="/events#past-mehfils"
          actionLabel="View Past Events"
          theme="dark"
        />
      </MotionReveal>

      <div className="mt-10">
        {nextEvent ? (
          <FeaturedEventCard event={nextEvent} artists={artists} />
        ) : (
          <MotionReveal>
            <div className="relative overflow-hidden rounded-sm border border-white/14 bg-[#141414] px-6 py-14 text-center sm:px-12 sm:py-20">
              <div
                className="mx-auto mb-6 h-[2px] w-14 bg-[#ED1C24]"
                aria-hidden="true"
              />
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#ED1C24]">
                Stay Tuned
              </span>
              <h3 className="mt-4 font-display text-4xl leading-[0.98] tracking-[0.02em] text-white uppercase sm:text-5xl">
                The next mehfil is in the making.
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F5F3F0]/78 sm:text-lg">
                We&apos;re working on bringing you more independent music,
                intimate performances and unforgettable experiences. Stay tuned
                for what&apos;s next.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <BrandButton href="/events" variant="primary" size="lg">
                  <span>Explore Past Events</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BrandButton>
                <BrandButton href="/contact" variant="outline-dark" size="lg">
                  <span>Contact Us</span>
                </BrandButton>
              </div>
            </div>
          </MotionReveal>
        )}
      </div>
    </SectionContainer>
  );
}
