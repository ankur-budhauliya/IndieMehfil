import type { Metadata } from "next";
import { envConfig } from "@/config/env";
import { siteConfig } from "@/config/site";
import type { Artist, Event } from "@/types";

export const SITE_URL = envConfig.siteUrl;
export const DEFAULT_OG_IMAGE_PATH = "/images/DAR00156.JPG";

export const SEO_DEFAULTS = {
  homeTitle: "IndieMehfil | Discover Independent Music, Artists & Live Mehfils",
  homeDescription:
    "Discover IndieMehfil – a platform celebrating independent music, emerging artists, intimate live concerts, musical mehfils and unique travel experiences.",
  coreKeywords: [
    "IndieMehfil",
    "Independent music India",
    "Indie music events",
    "Live music performances",
    "Independent artists",
    "Musical mehfils",
    "Intimate music concerts",
    "Musical travel experiences",
  ],
} as const;

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function toAbsoluteAssetUrl(assetPath: string): string {
  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${normalized}`;
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = DEFAULT_OG_IMAGE_PATH,
  imageAlt = "IndieMehfil independent musicians performing live at an intimate gathering",
  absoluteTitle = false,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const absoluteImageUrl = toAbsoluteAssetUrl(image);
  const mergedKeywords = Array.from(
    new Set([...SEO_DEFAULTS.coreKeywords, ...keywords])
  );

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      url: canonicalUrl,
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: absoluteImageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      images: [absoluteImageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    logo: toAbsoluteAssetUrl("/logo/indiemehfil-logo.png"),
    email: siteConfig.contactEmail,
    telephone: siteConfig.contactPhone,
    description: SEO_DEFAULTS.homeDescription,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.contactEmail,
        telephone: siteConfig.contactPhone,
        availableLanguage: ["en", "hi"],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    description: SEO_DEFAULTS.homeDescription,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function buildMusicEventSchema(event: Event) {
  const eventUrl = buildCanonicalUrl(`/events/${event.slug}`);
  const startDate = new Date(event.dateIso);
  // Confirmed session runs 6:00 PM – 8:00 PM (2 hours)
  const endDateIso = Number.isNaN(startDate.getTime())
    ? undefined
    : new Date(startDate.getTime() + 2 * 60 * 60 * 1000)
        .toISOString()
        .replace("Z", "+00:00");

  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    "@id": `${eventUrl}#event`,
    name: event.title,
    url: eventUrl,
    startDate: event.dateIso,
    ...(endDateIso ? { endDate: endDateIso } : {}),
    eventStatus:
      event.status === "upcoming"
        ? "https://schema.org/EventScheduled"
        : "https://schema.org/EventCompleted",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [toAbsoluteAssetUrl(event.posterImage)],
    description: `${event.presentedBy} presents ${event.title} featuring ${event.featuring.join(
      " and "
    )} on ${event.dateLabel} (${event.timeLabel}) at ${event.venue.fullLabel}.`,
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.venue.city,
        addressCountry: "IN",
      },
    },
    performer: event.featuring.map((artistName, idx) => ({
      "@type": "Person",
      name: artistName,
      ...(event.artistSlugs[idx]
        ? { url: buildCanonicalUrl(`/artists/${event.artistSlugs[idx]}`) }
        : {}),
    })),
    organizer: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: event.presentedBy,
      url: `${SITE_URL}/`,
    },
    ...(event.status === "upcoming"
      ? {
          offers: {
            "@type": "Offer",
            url: event.ticketing.bookingUrl,
            seller: {
              "@type": "Organization",
              name: event.ticketing.partnerName,
            },
          },
        }
      : {}),
  };
}

export function buildPersonSchema(artist: Artist) {
  const artistUrl = buildCanonicalUrl(`/artists/${artist.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${artistUrl}#person`,
    name: artist.name,
    url: artistUrl,
    image: toAbsoluteAssetUrl(artist.image.src),
    description:
      artist.verifiedRoleLabel ??
      `${artist.name} — Independent musician associated with IndieMehfil.`,
    affiliation: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: siteConfig.name,
    },
  };
}
