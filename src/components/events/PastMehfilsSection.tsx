import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import type { Event, PastEventPhoto } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { EventCard } from "./EventCard";

interface PastMehfilsSectionProps {
  pastEvents?: Event[];
  photos: PastEventPhoto[];
}

export function PastMehfilsSection({
  pastEvents = [],
  photos,
}: PastMehfilsSectionProps) {
  return (
    <SectionContainer
      id="past-mehfils"
      surface="charcoal"
      className="border-t border-white/12"
      aria-labelledby="past-mehfils-heading"
    >
      <SectionHeader
        eyebrow="Archive"
        title="Past Events"
        description="Every gathering leaves behind a story. Revisit our concluded sessions and the musical moments we've shared."
        actionHref="/gallery"
        actionLabel="View Full Gallery"
        theme="dark"
      />

      {pastEvents.length === 1 ? (
        <article className="mt-10 overflow-hidden rounded-sm border border-white/14 bg-[#141414] transition-colors duration-300 hover:border-[#ED1C24]">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="flex items-center justify-center border-b border-white/12 bg-[#080808] p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="relative w-full max-w-[360px] overflow-hidden rounded-sm border border-white/15 bg-[#080808] shadow-2xl">
                <Image
                  src={pastEvents[0].posterImage}
                  alt={pastEvents[0].posterAlt}
                  width={pastEvents[0].posterWidth}
                  height={pastEvents[0].posterHeight}
                  sizes="(max-width: 1024px) 92vw, 360px"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                  <span className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F3F0]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#888888]"
                      aria-hidden="true"
                    />
                    Event Concluded
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3F0]/75">
                    {pastEvents[0].presentedBy}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-3xl leading-[0.98] tracking-[0.02em] text-white uppercase sm:text-5xl">
                    {pastEvents[0].title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                    Featuring {pastEvents[0].featuring.join(" and ")}
                  </p>
                </div>

                <dl className="grid gap-4 rounded-sm border border-white/12 bg-[#080808]/65 p-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                        Date
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {pastEvents[0].dateLabel}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                        Time
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {pastEvents[0].timeLabel}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                        Venue
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {pastEvents[0].venue.fullLabel}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <Link
                  href={`/events/${pastEvents[0].slug}`}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-white/25 px-6 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24]"
                >
                  <span>View Event Details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
                  Past Session Archive
                </span>
              </div>
            </div>
          </div>
        </article>
      ) : pastEvents.length > 1 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : null}

      {photos.length > 0 ? (
        <div className={pastEvents.length > 0 ? "mt-14 border-t border-white/12 pt-12" : "mt-10"}>
          {pastEvents.length > 0 ? (
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              Moments From Past Mehfils
            </h3>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-sm border border-white/12 bg-[#080808]"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectPosition: photo.objectPosition ?? "50% 45%" }}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      ) : null}
    </SectionContainer>
  );
}
