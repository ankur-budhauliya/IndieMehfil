export interface TravelExperienceFormat {
  id: string;
  code: string;
  title: string;
  formatLabel: string;
  statusLabel: string;
  isDemo: boolean;
  summary: string;
  destinationNote: string;
  image: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
}

export interface PastTravelMoment {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

export interface TravelProjectsContent {
  eyebrow: string;
  headingPrimary: string;
  headingHighlight: string;
  intro: string;
  storyTitle: string;
  storyQuote: string;
  storyBody: string[];
  formats: TravelExperienceFormat[];
  pastMoments: PastTravelMoment[];
  emptyUpcomingNotice: {
    title: string;
    description: string;
  };
}

export interface TravelImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface TravelProjectHighlight {
  label: string;
  detail: string;
}

export interface TravelProjectArtist {
  name: string;
  slug: string;
  roleLabel: string;
  summary: string;
  image: TravelImageAsset;
}

export interface TravelDestinationStop {
  id: string;
  name: string;
  caption: string;
  image: TravelImageAsset;
}

/**
 * Future-proof data structure representing a single IndieMehfil Travel Project,
 * independent of geography (mountains, coasts, forests, heritage towns, lakes, deserts).
 */
export interface TravelProject {
  id: string;
  slug: string;
  name: string;
  editionBadge: string;
  tagline: string;
  theme: string;
  destination: string;
  dateLabel: string;
  subtitle: string;
  description: string;
  featuredArtists: TravelProjectArtist[];
  images: {
    hero: TravelImageAsset;
    gallery?: TravelImageAsset[];
  };
  musicExperienceDetails: TravelProjectHighlight[];
  stops: TravelDestinationStop[];
}

export interface DestinationEnvironment {
  id: string;
  name: string;
  caption: string;
  image: TravelImageAsset;
}

export interface TravelMusicExperienceItem {
  id: string;
  letter: "A" | "B" | "C" | "D";
  title: string;
  description: string;
  image: TravelImageAsset;
}

export interface TravelMemoryPhoto {
  id: string;
  themeLabel: string;
  caption: string;
  span: "dominant" | "wide" | "tall" | "standard";
  image: TravelImageAsset;
}

export interface TravelPageData {
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2Prefix: string;
    headlineHighlight: string;
    supportingText: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    backgroundSlides: TravelImageAsset[];
  };
  intro: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    paragraphs: string[];
    leadImage: TravelImageAsset;
    leadCaption: string;
    secondaryImage: TravelImageAsset;
    secondaryCaption: string;
  };
  featuredProjects: TravelProject[];
  destinationsSection: {
    eyebrow: string;
    heading: string;
    description: string;
    environments: DestinationEnvironment[];
  };
  musicExperienceSection: {
    eyebrow: string;
    heading: string;
    items: TravelMusicExperienceItem[];
  };
  memoriesSection: {
    eyebrow: string;
    heading: string;
    description: string;
    items: TravelMemoryPhoto[];
  };
  finalCta: {
    headline: string;
    supportingText: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    backgroundImage: TravelImageAsset;
  };
}
