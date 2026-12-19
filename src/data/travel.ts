import type { TravelProjectsContent } from "@/types";

/**
 * Centralized IndieMehfil Travel Projects dataset.
 * Uses only genuine IndieMehfil outdoor & fireside photographs and clearly labeled
 * demonstration format concepts—no fabricated itineraries, pricing, or fake departures.
 */
export const TRAVEL_PROJECTS_CONTENT: TravelProjectsContent = {
  eyebrow: "IndieMehfil // On The Road",
  headingPrimary: "Travel",
  headingHighlight: "Projects.",
  intro:
    "Taking the spirit of a mehfil beyond city walls—curating artist-led musical journeys, fireside listening retreats, and destination gatherings shaped by landscape and acoustic stillness.",
  storyTitle: "Where Music Meets The Open Road",
  storyQuote:
    "When songs leave city traffic behind and meet mountain air, campfires, and unhurried nights, listening turns into memory.",
  storyBody: [
    "Travel Projects extends IndieMehfil's intimate concert format into destination spaces—courtyards, hillside camps, and quiet retreats where musicians and listeners travel together without backstage barriers.",
    "Rather than rushing through standard tour stops, each initiative is built around slow listening, shared meals, acoustic sessions under open skies, and genuine connection between artists and travelers.",
  ],
  formats: [
    {
      id: "trv-fmt-01",
      code: "01",
      title: "Hillside Acoustic Retreats",
      formatLabel: "Concept Showcase",
      statusLabel: "Destination & Dates TBA",
      isDemo: true,
      summary:
        "Demonstration format for multi-evening mountain acoustic gatherings beneath string lights, pine trees, and unamplified rooms.",
      destinationNote:
        "Destination, route details, and artist lineup will be published when confirmed.",
      image: {
        src: "/images/IMG_0009.JPG",
        alt: "Acoustic guitarist performing outdoors at night beneath pine cones and string flags",
        objectPosition: "55% 35%",
      },
    },
    {
      id: "trv-fmt-02",
      code: "02",
      title: "Fireside Listening Circles",
      formatLabel: "Concept Showcase",
      statusLabel: "Destination & Dates TBA",
      isDemo: true,
      summary:
        "Demonstration format for late-night unplugged circles where artists and travelers gather closely around open campfires.",
      destinationNote:
        "Seasonal campfire destinations and itinerary structure will be announced prior to registration.",
      image: {
        src: "/images/IMG_0069.JPG",
        alt: "Listeners gathered around an outdoor campfire at night",
        objectPosition: "50% 45%",
      },
    },
    {
      id: "trv-fmt-03",
      code: "03",
      title: "Artist-Led Road Sessions",
      formatLabel: "Concept Showcase",
      statusLabel: "Destination & Dates TBA",
      isDemo: true,
      summary:
        "Demonstration format for documentary-style travel sessions pairing live outdoor performances with candid behind-the-scenes storytelling.",
      destinationNote:
        "Upcoming departure details and partner hosts are shared once finalized.",
      image: {
        src: "/images/IMG_0011.JPG",
        alt: "Acoustic musician performing live outdoors at night with a camera operator filming",
        objectPosition: "58% 35%",
      },
    },
  ],
  pastMoments: [
    {
      id: "trv-past-01",
      title: "Fireside Outdoor Stage",
      description:
        "Acoustic performance on woven rugs surrounded by campfires and seated listeners under the night sky.",
      src: "/images/IMG_0076.JPG",
      alt: "Performer playing guitar on a woven rug facing fireside listeners beside the IndieMehfil lightbox",
    },
    {
      id: "trv-past-02",
      title: "Night Strings Under Pine Cones",
      description:
        "Solo unplugged songwriting set framed by hanging pine cones, warm bulbs, and mountain air.",
      src: "/images/IMG_0028.JPG",
      alt: "Acoustic guitarist singing under pine cone garlands and warm bulbs at night",
    },
    {
      id: "trv-past-03",
      title: "Mountain Courtyard Session",
      description:
        "Intimate outdoor performance captured live beside prayer flags and timber benches.",
      src: "/images/IMG_0009.JPG",
      alt: "Guitarist performing outdoors under hanging pine cones and flags",
    },
  ],
  emptyUpcomingNotice: {
    title: "No Open Departures Listed Yet",
    description:
      "We do not list placeholder dates or speculative itineraries. When the next IndieMehfil Travel Project opens, full destination details and registrations will appear here—or reach out below to collaborate on a destination gathering.",
  },
};
