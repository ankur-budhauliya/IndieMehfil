import type { CityCode, MusicGenre } from "@/types";

export const siteConfig = {
  name: "IndieMehfil",
  tagline: "Intimate Stages. Independent Sound.",
  description:
    "A curated live-music collective and ticketing platform connecting independent Indian musicians with listening rooms, rooftops, and underground stages.",
  contactEmail: "curator@indiemehfil.in",
  cities: [
    { code: "all" as CityCode, label: "All Cities" },
    { code: "mumbai" as CityCode, label: "Mumbai" },
    { code: "delhi" as CityCode, label: "New Delhi" },
    { code: "bengaluru" as CityCode, label: "Bengaluru" },
    { code: "jaipur" as CityCode, label: "Jaipur" },
    { code: "pune" as CityCode, label: "Pune" },
    { code: "goa" as CityCode, label: "Goa" },
  ],
  genres: [
    { code: "all" as MusicGenre, label: "All Sounds" },
    { code: "indie-folk" as MusicGenre, label: "Indie Folk" },
    { code: "synth-pop" as MusicGenre, label: "Urdu Synth-Pop" },
    { code: "post-rock" as MusicGenre, label: "Post-Rock" },
    { code: "electronic" as MusicGenre, label: "Live Electronic" },
    { code: "neo-ghazal" as MusicGenre, label: "Neo-Ghazal" },
    { code: "acoustic" as MusicGenre, label: "Acoustic" },
  ],
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/about", label: "Our Story" },
    { href: "/events", label: "Events" },
    { href: "/travel-projects", label: "Travel Projects" },
    { href: "/artists", label: "Artists" },
    { href: "/gallery", label: "Gallery" },
  ],
  socials: {} as {
    instagram?: string;
    youtube?: string;
    spotify?: string;
  },
  marqueeItems: [
    "MUMBAI // WAREHOUSE LISTENING ROOM",
    "NEW DELHI // HERITAGE HAVELI SESSIONS",
    "BENGALURU // ANALOG MODULAR NIGHTS",
    "JAIPUR // TWILIGHT ROOFTOP ACOUSTIC",
    "PUNE // MILL LOFT POST-ROCK",
    "GOA // VINYL SUNSET RESIDENCY",
  ],
};
