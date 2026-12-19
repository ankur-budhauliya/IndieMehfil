import type { Event, PastEventPhoto } from "@/types";

/**
 * Centralized IndieMehfil event data.
 * IndieMehfil generally curates one musical mehfil per month.
 * Add new monthly events to `UPCOMING_EVENTS` and archive completed ones into `PAST_EVENTS`.
 */
export const UPCOMING_EVENTS: Event[] = [
  {
    id: "evt-2026-12",
    slug: "an-intimate-musical-session",
    title: "AN INTIMATE MUSICAL SESSION",
    presentedBy: "IndieMehfil × Films Unfiltered",
    featuring: ["Mrinal Sippy", "Ummeed"],
    artistSlugs: ["mrinal-sippy", "ummeed"],
    dateIso: "2026-12-20T18:00:00+05:30",
    dateLabel: "20 December 2026",
    timeLabel: "6:00 PM – 8:00 PM",
    venue: {
      name: "Ethiopian Cultural Centre",
      city: "New Delhi",
      fullLabel: "Ethiopian Cultural Centre, New Delhi",
    },
    ticketing: {
      partnerName: "Skillbox",
      bookingUrl: "https://sklbx.com/1RFuxZOa",
    },
    posterImage: "/posters/an-intimate-musical-session-official.jpg",
    posterAlt:
      "Official deep red and black event poster for An Intimate Musical Session presented by IndieMehfil and Films Unfiltered featuring Mrinal Sippy and Ummeed on 20 December 2026, 6:00 PM to 8:00 PM at Ethiopian Cultural Centre, New Delhi Chanakyapuri, ticketing partner Skillbox",
    posterWidth: 1280,
    posterHeight: 1600,
    status: "upcoming",
    featured: true,
  },
];

/**
 * Visual archive of past IndieMehfil gatherings using original photographs.
 * No fabricated event names, dates, or artist credits are added where unavailable.
 */
export const PAST_EVENT_ARCHIVE: PastEventPhoto[] = [
  {
    id: "past-01",
    src: "/images/IMG_0076.JPG",
    alt: "Past IndieMehfil outdoor fireside gathering and live acoustic performance",
    width: 2592,
    height: 1728,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-02",
    src: "/images/web/IMG_0541.jpg",
    alt: "Past IndieMehfil indoor listening room crowd clapping around performers",
    width: 4032,
    height: 3024,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-03",
    src: "/images/0a49636d-267c-4b0a-b4c0-c5fe9f478a78.jpg",
    alt: "Past IndieMehfil audience seated on floor durries and chairs applauding",
    width: 3840,
    height: 2160,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-04",
    src: "/images/IMG_0069.JPG",
    alt: "Past IndieMehfil campfire circle gathering at night",
    width: 2592,
    height: 1728,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-05",
    src: "/images/4a488c9b-7ff5-4eb0-a1f9-f0e4bdab49db.jpg",
    alt: "Past IndieMehfil indoor hall audience watching a live acoustic set",
    width: 4000,
    height: 3000,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-06",
    src: "/images/IMG_0037.JPG",
    alt: "Past IndieMehfil listeners gathered closely on floor rugs",
    width: 2592,
    height: 1728,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
];

export const ALL_EVENTS: Event[] = [...UPCOMING_EVENTS];
