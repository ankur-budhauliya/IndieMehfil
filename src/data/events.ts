import type { Event, PastEventPhoto } from "@/types";

/**
 * Centralized IndieMehfil event data.
 * IndieMehfil generally curates around one musical mehfil per month,
 * though only confirmed upcoming events should be added to `UPCOMING_EVENTS`.
 * Move completed events into `PAST_EVENTS` with `status: "past"`.
 */
export const UPCOMING_EVENTS: Event[] = [];

export const PAST_EVENTS: Event[] = [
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
      "Official deep red and black event poster for An Intimate Musical Session presented by IndieMehfil and Films Unfiltered featuring Mrinal Sippy and Ummeed on 20 December 2026, 6:00 PM to 8:00 PM at Ethiopian Cultural Centre, New Delhi Chanakyapuri",
    posterWidth: 1280,
    posterHeight: 1600,
    status: "past",
    featured: false,
  },
];

/**
 * Visual archive of past IndieMehfil gatherings using original photographs.
 * No fabricated event names, dates, or artist credits are added where unavailable.
 */
export const PAST_EVENT_ARCHIVE: PastEventPhoto[] = [
  {
    id: "past-01",
    src: "/images/DAR00159.JPG",
    alt: "Past IndieMehfil packed room cheering behind musicians holding acoustic and red electric guitars",
    width: 7008,
    height: 4672,
    orientation: "landscape",
    objectPosition: "50% 35%",
  },
  {
    id: "past-02",
    src: "/images/DSC_0075.JPG",
    alt: "Past IndieMehfil live outdoor acoustic performance beneath an illuminated brick archway",
    width: 6000,
    height: 4000,
    orientation: "landscape",
    objectPosition: "50% 32%",
  },
  {
    id: "past-03",
    src: "/images/64431039-a769-43da-b1b9-066f681b1cb5.jpg",
    alt: "Past IndieMehfil audience seated on chairs and floor rugs immersed in a live daytime session",
    width: 3840,
    height: 2160,
    orientation: "landscape",
    objectPosition: "50% 45%",
  },
  {
    id: "past-04",
    src: "/images/DSC_0265.JPG",
    alt: "Past IndieMehfil backlit acoustic guitarist performing outdoors beside the glowing stage box",
    width: 6000,
    height: 4000,
    orientation: "landscape",
    objectPosition: "62% 28%",
  },
  {
    id: "past-05",
    src: "/images/IMG_0172.JPG",
    alt: "Past IndieMehfil barefoot musician playing acoustic guitar on a small sofa beside a warm lamp",
    width: 2592,
    height: 1728,
    orientation: "landscape",
    objectPosition: "48% 35%",
  },
  {
    id: "past-06",
    src: "/images/DSC03582.JPG",
    alt: "Past IndieMehfil artists and organizers gathered under evening courtyard lights",
    width: 7952,
    height: 5304,
    orientation: "landscape",
    objectPosition: "50% 35%",
  },
];

export const ALL_EVENTS: Event[] = [...UPCOMING_EVENTS, ...PAST_EVENTS];
