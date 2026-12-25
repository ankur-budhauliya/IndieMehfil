import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { artistsService, eventsService } from "@/services";
import { buildPageMetadata, buildPersonSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { EventCard } from "@/components/events/EventCard";
import { cn } from "@/lib/utils";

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
    return {
      title: "Artist Not Found",
      robots: { index: false, follow: false },
    };
  }

  const roleDescription = artist.verifiedRoleLabel
    ? `${artist.name} — ${artist.verifiedRoleLabel} at IndieMehfil.`
    : `${artist.name} — Independent musician associated with IndieMehfil live music concerts and gatherings.`;

  return buildPageMetadata({
    title: `${artist.name} — Independent Artist`,
    description: roleDescription,
    path: `/artists/${artist.slug}`,
    image: artist.image.src,
    imageAlt: artist.image.alt,
  });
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
    <article className="bg-[#080808] py-12 sm:py-16">
      <JsonLd data={buildPersonSchema(artist)} />
      <div className="container-editorial">
        <Link
          href="/artists"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#888888] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Artists</span>
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              className={cn(
                "relative overflow-hidden rounded-sm border border-white/15 bg-[#242424]",
                artist.image.orientation === "portrait"
                  ? "mx-auto aspect-[3/4] max-w-md"
                  : "aspect-[3/2]"
              )}
            >
              <Image
                src={artist.image.src}
                alt={artist.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{
                  objectPosition: artist.image.objectPosition ?? "50% 30%",
                }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <span className="inline-block bg-[#ED1C24] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
              IndieMehfil Artist
            </span>
            <h1 className="text-section-heading text-white">{artist.name}</h1>
            {artist.verifiedRoleLabel ? (
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#ED1C24]">
                {artist.verifiedRoleLabel}
              </p>
            ) : null}

            {artist.bio?.length || artist.bioHighlight || artist.socials.website ? (
              <div className="space-y-4 pt-1 text-base leading-relaxed text-[#F5F3F0]/85 sm:text-lg">
                {artist.bio?.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}

                {artist.bioHighlight ? (
                  <div className="border-l-2 border-[#ED1C24] pl-4">
                    <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ED1C24]">
                      {artist.bioHighlight.label}
                    </p>
                    <p className="text-base leading-relaxed text-[#F5F3F0]/90">
                      {artist.bioHighlight.content}
                    </p>
                  </div>
                ) : null}

                {artist.socials.website ? (
                  <div className="pt-2">
                    <a
                      href={artist.socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#ED1C24] transition-colors hover:text-[#FF454B]"
                    >
                      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {artist.socials.website.replace(/^https?:\/\//, "")}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {upcomingShows.length > 0 ? (
          <section className="mt-16 space-y-6 border-t border-white/12 pt-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              Upcoming Appearance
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
          <div className="container-editorial h-[520px] animate-pulse rounded-sm border border-white/12 bg-[#242424]" />
        </div>
      }
    >
      <ArtistDetailContent params={params} />
    </Suspense>
  );
}
