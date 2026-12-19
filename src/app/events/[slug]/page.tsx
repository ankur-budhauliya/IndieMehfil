import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Ticket,
} from "lucide-react";
import { artistsService, eventsService } from "@/services";

export async function generateStaticParams() {
  const slugs = await eventsService.getAllEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await eventsService.getEventBySlug(slug);
  const event = res.data;

  if (!event) {
    return { title: "Mehfil Not Found" };
  }

  return {
    title: `${event.title} — ${event.dateLabel}`,
    description: `${event.presentedBy} featuring ${event.featuring.join(" and ")} at ${event.venue.fullLabel}.`,
    openGraph: {
      title: event.title,
      description: `${event.dateLabel} · ${event.timeLabel} · ${event.venue.fullLabel}`,
      images: [event.posterImage],
    },
  };
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const eventRes = await eventsService.getEventBySlug(slug);
  const event = eventRes.data;

  if (!event) {
    notFound();
  }

  const performingArtists = await artistsService.getArtistsBySlugs(
    event.artistSlugs
  );

  return (
    <article className="bg-[#080808] py-12 sm:py-16">
      <div className="container-editorial">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#888888] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Events</span>
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          {/* Uncropped Official Event Poster */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-white/15 bg-[#242424] p-4 sm:p-6">
              <Image
                src={event.posterImage}
                alt={event.posterAlt}
                width={event.posterWidth}
                height={event.posterHeight}
                priority
                sizes="(max-width: 1024px) 92vw, 440px"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* Verified Event Information */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#ED1C24] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                  Next Mehfil
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3F0]/80">
                  {event.presentedBy}
                </span>
              </div>

              <h1 className="text-section-heading text-white">{event.title}</h1>

              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                Featuring {event.featuring.join(" · ")}
              </p>
            </div>

            <dl className="grid gap-4 rounded-sm border border-white/12 bg-[#242424] p-6 sm:grid-cols-2">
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
                    {event.dateLabel}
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
                    {event.timeLabel}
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
                    {event.venue.fullLabel}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Featured Artists
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {performingArtists.map((artist) => (
                  <Link
                    key={artist.id}
                    href={`/artists/${artist.slug}`}
                    className="group flex items-center gap-4 rounded-sm border border-white/12 bg-[#242424] p-4 transition-colors hover:border-[#ED1C24]"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-[#080808]">
                      <Image
                        src={artist.image.src}
                        alt={artist.image.alt}
                        fill
                        sizes="64px"
                        style={{
                          objectPosition:
                            artist.image.objectPosition ?? "50% 30%",
                        }}
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#ED1C24]">
                        Performing Live
                      </span>
                      <span className="block truncate font-display text-2xl text-white uppercase group-hover:text-[#FF454B]">
                        {artist.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
              <a
                href={event.ticketing.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-[#ED1C24] px-7 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#FF454B]"
              >
                <Ticket className="h-4 w-4" aria-hidden="true" />
                <span>Book Your Tickets</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#888888]">
                Official Ticketing Partner: {event.ticketing.partnerName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] bg-[#080808] px-4 py-20">
          <div className="container-editorial h-[520px] animate-pulse rounded-sm border border-white/12 bg-[#242424]" />
        </div>
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}
