"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Ticket,
} from "lucide-react";
import type { Artist, Event } from "@/types";
import { BrandButton } from "@/components/common/BrandButton";

interface FeaturedEventCardProps {
  event: Event;
  artists?: Artist[];
}

export function FeaturedEventCard({
  event,
  artists = [],
}: FeaturedEventCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const eventArtists = artists.filter(
    (artist) =>
      artist.upcomingEventSlugs.includes(event.slug) ||
      event.featuring.includes(artist.name)
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-sm border border-white/15 bg-[#242424]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Official Event Poster (uncropped, original 971x1280 proportions) */}
        <div className="flex items-center justify-center border-b border-white/12 bg-[#080808] p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="relative w-full max-w-[420px] overflow-hidden rounded-sm border border-white/15 bg-[#080808] shadow-2xl">
            <Image
              src={event.posterImage}
              alt={event.posterAlt}
              width={event.posterWidth}
              height={event.posterHeight}
              priority
              sizes="(max-width: 1024px) 92vw, 420px"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Editorial Event Information */}
        <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
              <span className="inline-flex items-center gap-2 bg-[#ED1C24] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                Next Mehfil
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3F0]/80">
                {event.presentedBy}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-4xl leading-[0.96] tracking-[0.02em] text-white uppercase sm:text-5xl lg:text-6xl">
                {event.title}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                Featuring {event.featuring.join(" · ")}
              </p>
            </div>

            {/* Verified Artist Thumbnails */}
            {eventArtists.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {eventArtists.map((artist) => (
                  <Link
                    key={artist.id}
                    href={`/artists/${artist.slug}`}
                    className="group flex items-center gap-3.5 rounded-sm border border-white/12 bg-[#080808]/75 p-3 transition-colors hover:border-[#ED1C24]"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-[#080808]">
                      <Image
                        src={artist.image.src}
                        alt={artist.image.alt}
                        fill
                        sizes="56px"
                        style={{
                          objectPosition:
                            artist.image.objectPosition ?? "50% 30%",
                        }}
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#ED1C24]">
                        Featuring
                      </span>
                      <span className="block truncate font-display text-xl tracking-[0.02em] text-white uppercase">
                        {artist.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : null}

            {/* Verified Date, Time, Venue & Ticketing */}
            <dl className="grid gap-4 rounded-sm border border-white/12 bg-[#080808]/60 p-5 sm:grid-cols-2">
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
          </div>

          <div className="flex flex-col gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={event.ticketing.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-[#ED1C24] px-7 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#FF454B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#242424]"
              >
                <Ticket className="h-4 w-4" aria-hidden="true" />
                <span>Book Your Tickets</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <BrandButton
                href={`/events/${event.slug}`}
                variant="outline-dark"
                size="lg"
              >
                <span>Event Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
              Ticketing Partner: {event.ticketing.partnerName}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
