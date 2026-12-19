import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Radio,
  Users,
} from "lucide-react";
import { artistsService, eventsService } from "@/services";
import {
  formatEventDate,
  formatInr,
  getEventStatusMeta,
} from "@/lib/formatters";
import { EventBookingDialog } from "@/components/events/EventBookingDialog";
import { cn } from "@/lib/utils";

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
    title: `${event.title} — ${event.cityLabel}`,
    description: event.subtitle,
    openGraph: {
      title: event.title,
      description: event.subtitle,
      images: [event.coverImage],
    },
  };
}

export default async function EventDetailPage({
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
  const statusMeta = getEventStatusMeta(event.status, event.seatsRemaining);

  return (
    <article className="bg-[#080808] pb-24">
      <div className="border-b border-white/10 bg-[#080808] pt-8 pb-14 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A8A4A0] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Mehfils</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                  {event.edition}
                </span>
                <span className="text-white/25">/</span>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
                    statusMeta.tone === "crimson"
                      ? "bg-[#ED1C24] text-white"
                      : "border border-white/15 bg-[#242424] text-white"
                  )}
                >
                  {statusMeta.label}
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {event.title}
              </h1>

              <p className="text-lg leading-relaxed text-[#D1CCC7]">
                {event.subtitle}
              </p>

              <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#242424] p-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ED1C24]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A4A0]">
                      Date & Doors
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {formatEventDate(event.dateIso)}
                    </span>
                    <span className="block text-xs text-[#A8A4A0]">
                      Doors {event.doorsOpen} · Ends {event.endTime}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ED1C24]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A4A0]">
                      Listening Room
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {event.venue.name}
                    </span>
                    <span className="block text-xs text-[#A8A4A0]">
                      {event.venue.neighborhood}, {event.cityLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <EventBookingDialog
                  event={event}
                  triggerLabel={`Reserve Pass · From ${formatInr(event.startingPriceInr)}`}
                />
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A8A4A0]">
                  <Users className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                  Capped at {event.totalCapacity} listeners
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-[#242424]">
                <Image
                  src={event.coverImage}
                  alt={event.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <section className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                About This Edition
              </h2>
              <p className="text-base leading-relaxed text-[#D1CCC7] sm:text-lg">
                {event.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {event.soundTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-[#242424] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#F5F3F0] p-6 text-[#080808] sm:p-8">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ED1C24]">
                Curator’s Note
              </span>
              <p className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">
                “{event.curatorsNote}”
              </p>
              <div className="mt-4 border-t border-[#080808]/12 pt-4 text-xs text-[#080808]/75">
                <strong className="font-semibold text-[#080808]">
                  Acoustic Profile:
                </strong>{" "}
                {event.venue.acousticProfile} · {event.venue.address}
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Lineup on Stage
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {performingArtists.map((artist) => (
                  <Link
                    key={artist.id}
                    href={`/artists/${artist.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#242424] p-4 transition-colors hover:border-[#ED1C24]"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#080808]">
                      <Image
                        src={artist.portraitImage}
                        alt={artist.portraitAlt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#ED1C24]">
                        {artist.originCityLabel}
                      </p>
                      <h3 className="truncate font-display text-lg font-bold text-white group-hover:text-[#ED1C24]">
                        {artist.name}
                      </h3>
                      <p className="truncate text-xs text-[#A8A4A0]">
                        {artist.moniker}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#A8A4A0] group-hover:text-white" />
                  </Link>
                ))}
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Evening Run-of-Show
              </h2>
              <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#242424]">
                {event.schedule.map((slot) => (
                  <div
                    key={`${slot.time}-${slot.title}`}
                    className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Clock
                        className="h-4 w-4 shrink-0 text-[#ED1C24]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-semibold text-white">
                        {slot.time}
                      </span>
                    </div>
                    <div className="sm:text-right">
                      <p className="font-semibold text-white">{slot.title}</p>
                      {slot.notes ? (
                        <p className="text-xs text-[#A8A4A0]">{slot.notes}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-5 rounded-3xl border border-white/15 bg-[#242424] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ED1C24]">
                    <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                    Listening Passes
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
                    Choose Your Seat
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#A8A4A0]">
                  {event.seatsRemaining} left
                </span>
              </div>

              <div className="space-y-4">
                {event.ticketTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="space-y-3 rounded-2xl border border-white/10 bg-[#080808]/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {tier.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#A8A4A0]">
                          {tier.description}
                        </p>
                      </div>
                      <span className="font-display text-xl font-extrabold text-white">
                        {formatInr(tier.priceInr)}
                      </span>
                    </div>

                    <ul className="space-y-1 text-xs text-[#D1CCC7]">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#ED1C24]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-mono text-[11px] text-[#ED1C24]">
                        {tier.availableSeats} seats remaining
                      </span>
                      <EventBookingDialog
                        event={event}
                        defaultTierId={tier.id}
                        triggerLabel="Select Tier"
                        className="h-9 px-4 text-[11px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
