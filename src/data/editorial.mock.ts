export interface ManifestoPillar {
  number: string;
  title: string;
  description: string;
}

export interface CityChapter {
  city: string;
  code: "mumbai" | "delhi" | "bengaluru" | "jaipur" | "pune" | "goa";
  roomsCount: number;
  signatureRoom: string;
  vibe: string;
}

export const MANIFESTO_PILLARS: ManifestoPillar[] = [
  {
    number: "01",
    title: "Listening First, Always",
    description:
      "Every room is acoustically vetted before a single ticket goes live. No clinking bar chatter over quiet verses—our hosts honor the silence between notes.",
  },
  {
    number: "02",
    title: "85% Direct to the Artist",
    description:
      "Independent musicians keep the lion's share of every pass sold, backed by transparent settlements and zero hidden ticketing surcharges.",
  },
  {
    number: "03",
    title: "Architectural Spaces",
    description:
      "From 200-year-old sandstone havelis in Jaipur to reclaimed textile mills in Pune, the room itself is treated as the fourth member of the band.",
  },
];

export const CITY_CHAPTERS: CityChapter[] = [
  {
    city: "Mumbai",
    code: "mumbai",
    roomsCount: 7,
    signatureRoom: "Dockyard Listening Loft",
    vibe: "Salt air, horn speakers & late-night tape sessions",
  },
  {
    city: "New Delhi",
    code: "delhi",
    roomsCount: 5,
    signatureRoom: "Katra Neel Courtyard",
    vibe: "Heritage domes, chamber strings & winter mist",
  },
  {
    city: "Bengaluru",
    code: "bengaluru",
    roomsCount: 6,
    signatureRoom: "Substation 09",
    vibe: "Analog modular rigs, rain-soaked concrete & sub-bass",
  },
  {
    city: "Jaipur",
    code: "jaipur",
    roomsCount: 3,
    signatureRoom: "Sandstone Terrace",
    vibe: "Candlelit folk ballads & desert horizons",
  },
];
