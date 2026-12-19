import type { Artist, Event } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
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
          eyebrow="Next Mehfil"
          title="Upcoming Musical Session"
          description="IndieMehfil curates one intimate musical gathering each month."
          actionHref="/events#past-mehfils"
          actionLabel="Explore Past Mehfils"
          theme="dark"
        />
      </MotionReveal>

      <div className="mt-10">
        {nextEvent ? (
          <FeaturedEventCard event={nextEvent} artists={artists} />
        ) : (
          <div className="rounded-sm border border-white/12 bg-[#242424] p-10 text-center">
            <p className="font-display text-3xl text-white uppercase">
              Next Mehfil To Be Announced Soon
            </p>
            <p className="mt-2 text-sm text-[#888888]">
              We gather once a month. Check back soon for our next confirmed
              listening session.
            </p>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
