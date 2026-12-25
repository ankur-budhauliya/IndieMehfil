import type { Metadata } from "next";
import { ArrowDown, Mail } from "lucide-react";
import { eventsService } from "@/services";
import { buildMusicEventSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BrandButton } from "@/components/common/BrandButton";
import { FeaturedEventCard } from "@/components/events/FeaturedEventCard";
import { PastMehfilsSection } from "@/components/events/PastMehfilsSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Events — Live Music Performances & Musical Mehfils",
  description:
    "Explore IndieMehfil's live music performances, upcoming intimate musical mehfils, and our archive of concluded gatherings.",
  path: "/events",
  image: "/posters/an-intimate-musical-session-official.jpg",
  imageAlt: "An Intimate Musical Session presented by IndieMehfil and Films Unfiltered",
});

export default async function EventsPage() {
  const [eventsRes, pastEvents, pastPhotos] = await Promise.all([
    eventsService.getEvents(),
    eventsService.getPastEvents(),
    eventsService.getPastEventArchive(),
  ]);

  const upcomingEvent = eventsRes.items[0];

  return (
    <>
      {upcomingEvent ? (
        <JsonLd data={buildMusicEventSchema(upcomingEvent)} />
      ) : null}

      <SectionContainer surface="midnight">
        <SectionHeader
          eyebrow="Upcoming Events"
          title="Next Mehfil"
          description="IndieMehfil generally organizes around one intimate musical gathering each month. Confirmed sessions will be announced here."
          as="h1"
          theme="dark"
          className="mb-12"
        />

        {upcomingEvent ? (
          <FeaturedEventCard event={upcomingEvent} />
        ) : (
          <div className="relative overflow-hidden rounded-sm border border-white/14 bg-[#141414] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              className="mx-auto mb-6 h-[2px] w-14 bg-[#ED1C24]"
              aria-hidden="true"
            />
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#ED1C24]">
              Stay Tuned
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] tracking-[0.02em] text-white uppercase sm:text-5xl">
              The next mehfil is in the making.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F5F3F0]/78 sm:text-lg">
              Stay tuned! We&apos;re working on bringing you more independent
              music, intimate performances and unforgettable experiences.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <BrandButton href="/contact" variant="primary" size="lg">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </BrandButton>
              <BrandButton
                href="#past-mehfils"
                variant="outline-dark"
                size="lg"
              >
                <span>Explore Past Events</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
            </div>
          </div>
        )}
      </SectionContainer>

      <PastMehfilsSection pastEvents={pastEvents} photos={pastPhotos} />
    </>
  );
}
