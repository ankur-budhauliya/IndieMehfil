import type {
  TravelPageData,
  TravelProject,
  TravelProjectsContent,
} from "@/types";

/**
 * Centralized IndieMehfil Travel Projects dataset (homepage summary band).
 * Kept aligned with IndieMehfil's multi-environment musical travel concept.
 */
export const TRAVEL_PROJECTS_CONTENT: TravelProjectsContent = {
  eyebrow: "IndieMehfil // On The Road",
  headingPrimary: "Travel",
  headingHighlight: "Projects.",
  intro:
    "Taking the spirit of a mehfil beyond city walls—curating artist-led musical journeys, fireside listening circles, coastal sunsets, and destination gatherings shaped by landscape and acoustic stillness.",
  storyTitle: "Where Every Journey Finds Its Rhythm",
  storyQuote:
    "Whether it's a mountain escape, a coastal retreat, or an offbeat cultural destination, every journey has its own soundtrack.",
  storyBody: [
    "Travel Projects extends IndieMehfil's intimate concert format into destination spaces—coastlines, forests, mountain passes, heritage courtyards, and quiet retreats where musicians and listeners travel together without backstage barriers.",
    "Rather than rushing through standard tour stops, each initiative is built around slow discovery, shared meals, acoustic sessions under open skies, and genuine connection between artists and travellers.",
  ],
  formats: [
    {
      id: "trv-fmt-01",
      code: "01",
      title: "Destination Acoustic Retreats",
      formatLabel: "Concept Showcase",
      statusLabel: "Details Announced Per Edition",
      isDemo: true,
      summary:
        "Multi-evening live acoustic gatherings across coastlines, forests, heritage towns, and high-altitude valleys.",
      destinationNote:
        "Destination, route details, and artist lineup are shared per edition.",
      image: {
        src: "/images/travel/env-coastal-sunset.jpg",
        alt: "Travellers gathered around warm lanterns on a rocky coastal cliff with an acoustic guitarist at sunset",
        objectPosition: "50% 50%",
      },
    },
    {
      id: "trv-fmt-02",
      code: "02",
      title: "Fireside & Sunset Circles",
      formatLabel: "Concept Showcase",
      statusLabel: "Details Announced Per Edition",
      isDemo: true,
      summary:
        "Intimate unplugged circles where artists and travellers gather closely around open fires, beaches, and quiet courtyards.",
      destinationNote:
        "Destination setting and gathering format are announced per project.",
      image: {
        src: "/images/IMG_0069.JPG",
        alt: "Listeners gathered warmly around an outdoor campfire at night",
        objectPosition: "50% 45%",
      },
    },
    {
      id: "trv-fmt-03",
      code: "03",
      title: "Artist-Led Road Sessions",
      formatLabel: "Concept Showcase",
      statusLabel: "Details Announced Per Edition",
      isDemo: true,
      summary:
        "Travelling alongside independent musicians with live unplugged performances and candid behind-the-scenes stories.",
      destinationNote:
        "Current and upcoming edition details appear on the Travel Projects page.",
      image: {
        src: "/images/travel/mountain-road.jpg",
        alt: "Independent musicians carrying guitar cases together along the road between live sessions",
        objectPosition: "50% 34%",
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
      title: "Night Strings Outdoors",
      description:
        "Solo unplugged songwriting set framed by warm bulbs and evening air.",
      src: "/images/IMG_0028.JPG",
      alt: "Acoustic guitarist singing under warm bulbs and evening decor at night",
    },
    {
      id: "trv-past-03",
      title: "Open-Air Acoustic Gathering",
      description:
        "Intimate outdoor performance captured live beside string flags and timber seating.",
      src: "/images/IMG_0081.JPG",
      alt: "Guitarist performing outdoors on a woven rug beneath hanging pine cones and colorful prayer flags",
    },
  ],
  emptyUpcomingNotice: {
    title: "Explore Active Editions",
    description:
      "When an IndieMehfil Travel Project opens, full destination details and registrations appear on the Travel Projects page.",
  },
};

/**
 * Spiti Circuit — one featured edition under IndieMehfil Travel Projects.
 * Kept modular so additional projects in completely different destinations
 * (coastal, forest, heritage, desert, lakeside) can be added cleanly.
 */
const SPITI_CIRCUIT_PROJECT: TravelProject = {
  id: "spiti-circuit",
  slug: "spiti-circuit",
  name: "SPITI CIRCUIT",
  editionBadge: "Featured Travel Project · Himalayan Edition",
  tagline: "A Musical Trip for Travellers.",
  theme: "Music. Mountains. Memories.",
  destination: "Spiti Valley, Himachal Pradesh",
  dateLabel: "June 27 – July 03",
  subtitle: "Seven days of mountains, music and memories.",
  description:
    "As one chapter within IndieMehfil Travel Projects, Spiti Circuit pairs a seven-day Himalayan journey with 3–4 intimate unplugged performances—travelling alongside FiddleCraft aka Gaurav Kadu across high passes, ancient villages, lakes, and monasteries.",
  featuredArtists: [
    {
      name: "FiddleCraft aka Gaurav Kadu",
      slug: "fiddlecraft-aka-gaurav-kadu",
      roleLabel: "Featured Performer — Spiti Circuit",
      summary:
        "Travelling alongside the group for 3–4 live unplugged sessions across the Spiti Circuit—where songs unfold against open Himalayan passes, village stops, and quiet evenings.",
      image: {
        src: "/images/artists/fiddlecraft.jpg",
        alt: "Official photograph of FiddleCraft aka Gaurav Kadu performing live with guitar and microphone",
        width: 4284,
        height: 5712,
        objectPosition: "55% 24%",
      },
    },
  ],
  images: {
    hero: {
      src: "/images/travel/spiti-circuit.jpg",
      alt: "Sweeping panorama of the Spiti River winding through ochre sandstone Himalayan mountains",
      width: 1344,
      height: 756,
      objectPosition: "50% 48%",
    },
  },
  musicExperienceDetails: [
    {
      label: "3–4 Indie Music Shows",
      detail: "Live unplugged performances",
    },
    {
      label: "Featuring FiddleCraft",
      detail: "FiddleCraft aka Gaurav Kadu",
    },
    {
      label: "June 27 – July 03",
      detail: "Seven-day musical journey",
    },
    {
      label: "Himalayan Travel Experience",
      detail: "One edition of IndieMehfil journeys",
    },
  ],
  stops: [
    {
      id: "dest-langza",
      name: "Langza",
      caption: "The gateway to Spiti.",
      image: {
        src: "/images/travel/dest-langza.jpg",
        alt: "Langza village plateau beneath snow-covered Himalayan peaks in golden daylight",
        width: 1152,
        height: 864,
        objectPosition: "50% 45%",
      },
    },
    {
      id: "dest-chitkul",
      name: "Chitkul",
      caption: "The last village of India.",
      image: {
        src: "/images/travel/dest-chitkul.jpg",
        alt: "Wooden slate-roofed houses of Chitkul village beside the Baspa river and pine-forested mountains",
        width: 1152,
        height: 864,
        objectPosition: "50% 50%",
      },
    },
    {
      id: "dest-nako-lake",
      name: "Nako Lake",
      caption: "A beautiful Himalayan lake.",
      image: {
        src: "/images/travel/dest-nako.jpg",
        alt: "Tranquil emerald waters of Nako Lake reflecting rocky Himalayan slopes and prayer flags",
        width: 1152,
        height: 864,
        objectPosition: "50% 52%",
      },
    },
    {
      id: "dest-kaza",
      name: "Kaza",
      caption: "The heart of Spiti.",
      image: {
        src: "/images/travel/dest-kaza.jpg",
        alt: "Kaza town settled along the braided Spiti riverbed beneath twilight sandstone peaks",
        width: 1152,
        height: 864,
        objectPosition: "50% 48%",
      },
    },
    {
      id: "dest-highest-villages",
      name: "Highest Villages",
      caption: "Explore life above the clouds.",
      image: {
        src: "/images/travel/dest-highest-villages.jpg",
        alt: "Whitewashed high-altitude Himalayan settlement perched on a ridge above a sea of morning clouds",
        width: 1152,
        height: 864,
        objectPosition: "50% 45%",
      },
    },
    {
      id: "dest-cozy-cafes",
      name: "Cozy Cafes",
      caption: "Relax, unwind and connect.",
      image: {
        src: "/images/travel/dest-cozy-cafe.jpg",
        alt: "Warm stone and timber mountain cafe interior with brass mugs and an acoustic guitar facing snowy windows",
        width: 1152,
        height: 864,
        objectPosition: "50% 50%",
      },
    },
    {
      id: "dest-hikkim-post-office",
      name: "Hikkim Post Office",
      caption: "Known for its high-altitude location.",
      image: {
        src: "/images/travel/dest-hikkim.jpg",
        alt: "High-altitude Spiti stone landmark with prayer flags overlooking an expansive canyon valley",
        width: 1152,
        height: 864,
        objectPosition: "50% 48%",
      },
    },
    {
      id: "dest-key-monasteries",
      name: "Key Monasteries",
      caption: "Explore ancient Himalayan monasteries.",
      image: {
        src: "/images/travel/dest-key-monastery.jpg",
        alt: "Tiered whitewashed Buddhist monastery perched high on a cliff above the Spiti valley floor",
        width: 1152,
        height: 864,
        objectPosition: "50% 45%",
      },
    },
  ],
};

/**
 * Complete /travel-projects page dataset combining the platform-wide musical
 * travel ethos with Spiti Circuit as a featured project.
 */
export const TRAVEL_PAGE_DATA: TravelPageData = {
  hero: {
    eyebrow: "Travel Projects by IndieMehfil",
    headlineLine1: "Where Every Journey",
    headlineLine2Prefix: "Finds Its",
    headlineHighlight: "Rhythm.",
    supportingText:
      "From mountain trails to coastal sunsets, experience extraordinary destinations with independent artists, live music and people who share your passion for discovery.",
    primaryCtaLabel: "Explore the Journey",
    secondaryCtaLabel: "Our Experience",
    backgroundSlides: [
      {
        src: "/images/travel/env-coastal-sunset.jpg",
        alt: "Travellers gathered around lanterns on a rocky coastal cliff watching the ocean sunset with an acoustic guitarist",
        width: 1344,
        height: 756,
        objectPosition: "50% 52%",
      },
      {
        src: "/images/IMG_0076.JPG",
        alt: "Intimate IndieMehfil open-air acoustic gathering surrounded by glowing campfires at night",
        width: 2592,
        height: 1728,
        objectPosition: "50% 46%",
      },
      {
        src: "/images/travel/hero-himalayas.jpg",
        alt: "Winding mountain road beneath snow-dusted Himalayan ridges at sunrise",
        width: 1344,
        height: 756,
        objectPosition: "50% 42%",
      },
      {
        src: "/images/travel/dest-chitkul.jpg",
        alt: "Pine forest slopes and wooden heritage homes beside a clear mountain river",
        width: 1152,
        height: 864,
        objectPosition: "50% 50%",
      },
    ],
  },
  intro: {
    eyebrow: "More Than A Destination",
    headingLine1: "Not Just a Destination.",
    headingHighlight: "A Musical Journey.",
    paragraphs: [
      "We believe the best journeys are the ones that bring people together.",
      "IndieMehfil creates unique travel experiences where independent music and exploration come together. Travel with artists, discover extraordinary places, attend intimate live performances and connect with people who love music as much as you do.",
      "Whether it's a mountain escape, a coastal retreat or an offbeat cultural destination, every journey has its own soundtrack.",
    ],
    leadImage: {
      src: "/images/travel/env-coastal-sunset.jpg",
      alt: "Intimate acoustic session on a coastal sunset cliff beside warm brass lanterns",
      width: 1344,
      height: 756,
      objectPosition: "50% 50%",
    },
    leadCaption: "Coastal sunsets & acoustic sessions",
    secondaryImage: {
      src: "/images/IMG_0076.JPG",
      alt: "Outdoor IndieMehfil live music session around campfires and woven floor rugs",
      width: 2592,
      height: 1728,
      objectPosition: "50% 45%",
    },
    secondaryCaption: "Open-air gatherings & shared nights",
  },
  featuredProjects: [SPITI_CIRCUIT_PROJECT],
  destinationsSection: {
    eyebrow: "Beyond One Geography",
    heading: "Every Destination Has a Soundtrack.",
    description:
      "From breathtaking landscapes to hidden cultural corners, discover places that become unforgettable when experienced through music.",
    environments: [
      {
        id: "env-coastal",
        name: "Beaches & Coastal Retreats",
        caption:
          "Cliffside sunsets, salt air, and acoustic chords carried by ocean winds.",
        image: {
          src: "/images/travel/env-coastal-sunset.jpg",
          alt: "Travellers listening to an acoustic guitarist beside ocean waves at golden hour",
          width: 1344,
          height: 756,
          objectPosition: "50% 50%",
        },
      },
      {
        id: "env-forests",
        name: "Forests & Nature Escapes",
        caption:
          "Woodland trails, flowing rivers, and timber settlements away from the rush.",
        image: {
          src: "/images/travel/dest-chitkul.jpg",
          alt: "Carved wooden houses and green pine-forested slopes beside a Himalayan river",
          width: 1152,
          height: 864,
          objectPosition: "50% 50%",
        },
      },
      {
        id: "env-mountains",
        name: "Mountains & High Valleys",
        caption:
          "Winding passes and star-filled plateaus hosting unamplified live sets.",
        image: {
          src: "/images/travel/hero-himalayas.jpg",
          alt: "Winding high-altitude mountain road framed by golden morning peaks",
          width: 1344,
          height: 756,
          objectPosition: "50% 42%",
        },
      },
      {
        id: "env-lakeside",
        name: "Lakeside & Offbeat Corners",
        caption:
          "Still emerald waters, quiet shores, and dusk conversations around lanterns.",
        image: {
          src: "/images/travel/dest-nako.jpg",
          alt: "Reflective emerald waters of an alpine lake bordered by weathered stone walls",
          width: 1152,
          height: 864,
          objectPosition: "50% 52%",
        },
      },
      {
        id: "env-heritage",
        name: "Heritage & Intimate Rooms",
        caption:
          "Acoustic cafes, historic towns, and warm indoor sanctuaries built for close listening.",
        image: {
          src: "/images/travel/dest-cozy-cafe.jpg",
          alt: "Warm rustic timber and stone interior with brass tea cups and an acoustic guitar",
          width: 1152,
          height: 864,
          objectPosition: "50% 50%",
        },
      },
      {
        id: "env-countryside",
        name: "Countryside & Courtyard Gatherings",
        caption:
          "Woven rugs under open skies where artists and strangers gather as one circle.",
        image: {
          src: "/images/IMG_0009.JPG",
          alt: "Acoustic guitarist performing outdoors under warm bulbs and festival flags at night",
          width: 2592,
          height: 1728,
          objectPosition: "55% 32%",
        },
      },
    ],
  },
  musicExperienceSection: {
    eyebrow: "The Music Experience",
    heading: "The Soundtrack of the Journey.",
    items: [
      {
        id: "exp-live-sessions",
        letter: "A",
        title: "Live Indie Sessions",
        description:
          "Intimate independent music performances in extraordinary locations.",
        image: {
          src: "/images/DSC_0075.JPG",
          alt: "Guitarist performing an open-air evening acoustic set beneath an illuminated brick archway",
          width: 6000,
          height: 4000,
          objectPosition: "50% 34%",
        },
      },
      {
        id: "exp-travel-artists",
        letter: "B",
        title: "Travel With Artists",
        description:
          "Share the journey with independent musicians and discover the stories behind their music.",
        image: {
          src: "/images/travel/mountain-road.jpg",
          alt: "Independent musicians carrying guitar cases together along the road",
          width: 1344,
          height: 756,
          objectPosition: "50% 35%",
        },
      },
      {
        id: "exp-destination-connections",
        letter: "C",
        title: "Destination Connections",
        description:
          "Discover the beauty, culture and character of every destination, from coastlines and forests to mountains and heritage towns.",
        image: {
          src: "/images/travel/env-coastal-sunset.jpg",
          alt: "Travellers gathered at dusk along a scenic rocky coastline with music and lanterns",
          width: 1344,
          height: 756,
          objectPosition: "50% 50%",
        },
      },
      {
        id: "exp-bonfires-mehfils",
        letter: "D",
        title: "Bonfires & Mehfils",
        description:
          "From beachside sunsets to mountain bonfires, share music, conversations and unforgettable evenings.",
        image: {
          src: "/images/IMG_0069.JPG",
          alt: "Travellers and music lovers gathered around a glowing evening campfire under open skies",
          width: 2592,
          height: 1728,
          objectPosition: "50% 48%",
        },
      },
    ],
  },
  memoriesSection: {
    eyebrow: "Travel Memories",
    heading: "Frames From Road & Gathering",
    description:
      "Coastlines, mountain passes, campsites, bonfires, and unamplified rooms—moments shaped by travel and live music.",
    items: [
      {
        id: "mem-coastal-sunsets",
        themeLabel: "Coastal Gatherings",
        caption: "Ocean breeze, warm lanterns, and acoustic chords at dusk.",
        span: "dominant",
        image: {
          src: "/images/travel/env-coastal-sunset.jpg",
          alt: "Acoustic guitarist playing beside four friends on a rocky coastal cliff at sunset",
          width: 1344,
          height: 756,
          objectPosition: "50% 50%",
        },
      },
      {
        id: "mem-live-performances",
        themeLabel: "Live Performances",
        caption: "IndieMehfil outdoor unplugged set with audiences gathered close.",
        span: "standard",
        image: {
          src: "/images/DSC_0265.JPG",
          alt: "Backlit acoustic guitarist reaching out to the audience beside the glowing IndieMehfil lightbox",
          width: 6000,
          height: 4000,
          objectPosition: "60% 28%",
        },
      },
      {
        id: "mem-artists-travelling",
        themeLabel: "Artists Travelling",
        caption: "Instruments packed on the road between intimate shows.",
        span: "standard",
        image: {
          src: "/images/travel/mountain-road.jpg",
          alt: "Musicians holding guitar cases beside a travel vehicle overlooking open valleys",
          width: 1344,
          height: 756,
          objectPosition: "50% 34%",
        },
      },
      {
        id: "mem-campsites",
        themeLabel: "Night Campsites",
        caption: "Lit tents beneath twilight skies far from city traffic.",
        span: "wide",
        image: {
          src: "/images/travel/campsite-dusk.jpg",
          alt: "Illuminated dome tents beside a warm campfire under deep twilight skies",
          width: 1344,
          height: 756,
          objectPosition: "50% 52%",
        },
      },
      {
        id: "mem-mountain-landscapes",
        themeLabel: "Highland Horizons",
        caption: "High passes and river valleys catching morning light.",
        span: "standard",
        image: {
          src: "/images/travel/hero-himalayas.jpg",
          alt: "Winding pass road beneath snow-capped peaks bathed in morning sunlight",
          width: 1344,
          height: 756,
          objectPosition: "50% 42%",
        },
      },
      {
        id: "mem-bonfire-sessions",
        themeLabel: "Bonfire Sessions",
        caption: "Campfire embers holding stories long after midnight.",
        span: "standard",
        image: {
          src: "/images/IMG_0069.JPG",
          alt: "Friends and listeners gathered warmly around an outdoor campfire at night",
          width: 2592,
          height: 1728,
          objectPosition: "50% 48%",
        },
      },
    ],
  },
  finalCta: {
    headline: "The Next Great Story Could Be Yours.",
    supportingText:
      "Travel for the music. Stay for the connections. Leave with memories.",
    primaryCtaLabel: "Travel With IndieMehfil",
    secondaryCtaLabel: "Contact Us",
    backgroundImage: {
      src: "/images/IMG_0076.JPG",
      alt: "Outdoor IndieMehfil acoustic stage surrounded by warm light and seated guests",
      width: 2592,
      height: 1728,
      objectPosition: "50% 45%",
    },
  },
};
