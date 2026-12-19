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
