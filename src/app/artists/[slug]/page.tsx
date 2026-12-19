import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Disc3, ExternalLink, Music2 } from "lucide-react";
import { artistsService, eventsService } from "@/services";
import { EventCard } from "@/components/events/EventCard";

export async function generateStaticParams() {
  const slugs = await artistsService.getAllArtistSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await artistsService.getArtistBySlug(slug);
  const artist = res.data;

  if (!artist) {
    return { title: "Artist Not Found" };
  }

  return {
    title: `${artist.name} — ${artist.moniker}`,
    description: artist.tagline,
    openGraph: {
      title: artist.name,
      description: artist.tagline,
      images: [artist.portraitImage],
    },
  };
}

async function ArtistDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artistRes = await artistsService.getArtistBySlug(slug);
  const artist = artistRes.data;

  if (!artist) {
    notFound();
  }

  const allEvents = await eventsService.getEvents({ pageSize: 24 });
  const upcomingShows = allEvents.items.filter((ev) =>
    artist.upcomingEventSlugs.includes(ev.slug)
  );

  return (
    <article className="bg-[#080808] pb-24">
      <div className="border-b border-white/10 pt-8 pb-16 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/artists"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A8A4A0] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Artist Roster</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/15 bg-[#242424]">
                <Image
                  src={artist.image?.src ?? artist.portraitImage}
                  alt={artist.image?.alt ?? artist.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  style={{
                    objectPosition: artist.image?.objectPosition ?? "50% 25%",
                  }}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#ED1C24] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  {artist.originCityLabel}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A8A4A0]">
                  {artist.moniker}
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[0.98] text-white sm:text-5xl lg:text-6xl">
                {artist.name}
              </h1>

              <p className="text-lg leading-relaxed text-[#D1CCC7] sm:text-xl">
                {artist.tagline}
              </p>

              <p className="text-base leading-relaxed text-[#A8A4A0]">
                {artist.bio}
              </p>

              <div className="flex flex-wrap gap-2">
                {artist.instruments.map((inst) => (
                  <span
                    key={inst}
                    className="rounded-md border border-white/15 bg-[#242424] px-3 py-1.5 font-mono text-xs text-white"
                  >
                    {inst}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white">
                  <Disc3 className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                  <span>{artist.mehfilAppearances} Mehfil Appearances</span>
                </div>

                <div className="flex flex-wrap gap-4">
                  {Object.entries(artist.socials).map(([platform, url]) =>
                    url ? (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#A8A4A0] transition-colors hover:text-[#ED1C24]"
                      >
                        <span>{platform}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {artist.pressQuote || artist.notableTracks.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-12">
            {artist.pressQuote ? (
              <div className="rounded-sm bg-[#F5F3F0] p-8 text-[#080808] lg:col-span-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#ED1C24]">
                  Press Dispatch
                </span>
                <blockquote className="mt-4 font-display text-2xl font-extrabold leading-snug">
                  “{artist.pressQuote.quote}”
                </blockquote>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#080808]/70">
                  — {artist.pressQuote.publication}
                </p>
              </div>
            ) : null}

            {artist.notableTracks.length > 0 ? (
              <div className="rounded-sm border border-white/10 bg-[#242424] p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                    Signature Live Repertoire
                  </h2>
                  <Music2 className="h-4 w-4 text-[#A8A4A0]" aria-hidden="true" />
                </div>

                <div className="mt-4 divide-y divide-white/10">
                  {artist.notableTracks.map((track, idx) => (
                    <div
                      key={track.id}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#ED1C24]">
                          0{idx + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-white">
                            {track.title}
                          </p>
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A8A4A0]">
                            {track.mood} · {track.year}
                            {track.bpm ? ` · ${track.bpm} BPM` : ""}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#D1CCC7]">
                        {track.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {upcomingShows.length > 0 ? (
          <section className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              Upcoming Mehfil Appearances
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingShows.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}

export default function ArtistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] bg-[#080808] px-4 py-20">
          <div className="mx-auto h-[520px] max-w-7xl animate-pulse rounded-sm border border-white/10 bg-[#242424]" />
        </div>
      }
    >
      <ArtistDetailContent params={params} />
    </Suspense>
  );
}
