export interface StoryParagraph {
  id: string;
  text: string;
}

export interface PhilosophyItem {
  code: string;
  title: string;
  accentWord: string;
  description: string;
}

export interface StoryGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  aspect: "portrait" | "landscape" | "wide";
  objectPosition?: string;
}

export interface AboutContent {
  eyebrow: string;
  headingPrimary: string;
  headingHighlight: string;
  leadDescription: string;
  storyTitle: string;
  pullQuote: string;
  paragraphs: StoryParagraph[];
  philosophyEyebrow: string;
  philosophyHeading: string;
  philosophyItems: PhilosophyItem[];
  gallery: StoryGalleryItem[];
}

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: "The Story Behind the Music",
  headingPrimary: "More Than Music.",
  headingHighlight: "It's a Mehfil.",
  leadDescription:
    "We believe music is better when it's shared. IndieMehfil was born from a love for independent music, meaningful connections and the magic of live experiences.",
  storyTitle: "Why We Gather",
  pullQuote:
    "When the room goes quiet enough to hear fingers glide across strings, strangers stop being an audience and become a mehfil.",
  paragraphs: [
    {
      id: "story-1",
      text: "Independent music was never meant to compete with bar chatter or sit buried behind distant festival barricades. IndieMehfil grew out of a simple love for honest songwriting and the electricity that happens when an artist performs only a few feet away from people who truly came to listen.",
    },
    {
      id: "story-2",
      text: "We focus on giving emerging and independent voices a dedicated room where original music takes center stage. Every gathering is shaped to feel personal—woven rugs on the floor, warm light, and an unhurried evening where artists and audiences share the same space without walls between them.",
    },
    {
      id: "story-3",
      text: "Long after the final chord fades, what stays is the feeling of the room: the shared chorus, the conversations after the set, and a memory you carry home.",
    },
  ],
  philosophyEyebrow: "Our Philosophy",
  philosophyHeading: "Three Beliefs That Shape Every Room",
  philosophyItems: [
    {
      code: "A",
      title: "Independent Voices",
      accentWord: "Unfiltered",
      description:
        "We celebrate artists who create music on their own terms.",
    },
    {
      code: "B",
      title: "Meaningful Gatherings",
      accentWord: "Intimate",
      description:
        "We create spaces where strangers connect through music.",
    },
    {
      code: "C",
      title: "Unforgettable Experiences",
      accentWord: "Lasting",
      description:
        "We believe the best musical moments stay with us long after the show ends.",
    },
  ],
  gallery: [
    {
      id: "gal-founder",
      src: "/images/sukh.jpg",
      alt: "Sukh, founder of IndieMehfil, seated at a microphone before a lit brick archway beside the illuminated IndieMehfil stage box and an acoustic guitar",
      caption: "Sukh, founder of IndieMehfil — creating rooms where music finds its people",
      tag: "Meet The Founder",
      aspect: "wide",
      objectPosition: "50% 42%",
    },
    {
      id: "gal-candid",
      src: "/images/e85ba930-d36d-404c-8ce8-1640cfc3c56e.jpg",
      alt: "Listeners seated barefoot on striped floor rugs immersed in an intimate performance",
      caption: "Floor-mat listening up close",
      tag: "Candid Moment",
      aspect: "portrait",
      objectPosition: "50% 35%",
    },
    {
      id: "gal-applause",
      src: "/images/0a49636d-267c-4b0a-b4c0-c5fe9f478a78.jpg",
      alt: "Audience seated on floor durries and chairs applauding warmly during a session",
      caption: "Shared applause across rugs and chairs",
      tag: "Audience Connection",
      aspect: "landscape",
      objectPosition: "50% 40%",
    },
    {
      id: "gal-circle",
      src: "/images/IMG_0037.JPG",
      alt: "Listeners gathered closely on floor rugs in a warm living-room mehfil",
      caption: "Conversations and stillness between sets",
      tag: "Intimate Circle",
      aspect: "landscape",
      objectPosition: "50% 40%",
    },
  ],
};
