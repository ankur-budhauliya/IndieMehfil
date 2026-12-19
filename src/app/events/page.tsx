import type { Metadata } from "next";
import { artistsService, eventsService } from "@/services";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeaturedEventCard } from "@/components/events/FeaturedEventCard";
import { PastMehfilsSection } from "@/components/events/PastMehfilsSection";

export const metadata: Metadata = {
  title: "Events — Upcoming & Past Mehfils",
  description:
    "View IndieMehfil's confirmed upcoming musical session and explore our archive of past gatherings.",
};

export default async function EventsPage() {
  const [eventsRes, pastPhotos, artistsRes] = await Promise.all([
    eventsService.getEvents(),
    eventsService.getPastEventArchive(),
    artistsService.getFeaturedArtists(),
  ]);

  const upcomingEvent = eventsRes.items[0];
  const featuredArtists = artistsRes.data;

  return (
    <>
      <SectionContainer surface="midnight">
        <SectionHeader
          eyebrow="Next Mehfil"
          title="Upcoming Event"
          description="IndieMehfil generally organizes one intimate musical gathering each month."
          theme="dark"
          className="mb-12"
        />

        {upcomingEvent ? (
          <FeaturedEventCard event={upcomingEvent} artists={featuredArtists} />
        ) : (
          <div className="rounded-sm border border-white/12 bg-[#242424] p-12 text-center">
            <h2 className="font-display text-3xl text-white uppercase">
              No Upcoming Event Listed Right Now
            </h2>
            <p className="mt-2 text-sm text-[#888888]">
              Check back soon for next month’s confirmed mehfil.
            </p>
          </div>
        )}
      </SectionContainer>

      <PastMehfilsSection photos={pastPhotos} />
    </>
  );
}
