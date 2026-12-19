import type { Event } from "@/types";
import { SectionHeader } from "@/components/common/SectionHeader";
import {
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/common/MotionReveal";
import { EventCard } from "@/components/events/EventCard";

interface FeaturedEventsSectionProps {
  events: Event[];
}

export function FeaturedEventsSection({ events }: FeaturedEventsSectionProps) {
  return (
    <section className="bg-[#080808] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeader
            eyebrow="Upcoming Calendar"
            title="Curated Rooms & Secret Stages"
            description="Every IndieMehfil edition is strictly capacity-capped and acoustically tuned for deep listening."
            actionHref="/events"
            actionLabel="All Upcoming Mehfils"
            theme="dark"
          />
        </MotionReveal>

        <MotionStagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event, index) => (
            <MotionStaggerItem key={event.id}>
              <EventCard event={event} priority={index === 0} />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
