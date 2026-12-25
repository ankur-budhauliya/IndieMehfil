import type { Artist } from "@/types";

/**
 * Centralized IndieMehfil official artists roster.
 * Biographies are sourced verbatim (with minor grammar/formatting polish only)
 * from verified artist descriptions.
 */
export const ARTISTS: Artist[] = [
  {
    id: "art-fiddlecraft",
    slug: "fiddlecraft-aka-gaurav-kadu",
    name: "Fiddlecraft (Gaurav Kadu)",
    featured: false,
    image: {
      src: "/images/artists/fiddlecraft.jpg",
      alt: "Official photograph of Fiddlecraft (Gaurav Kadu) performing live with guitar and microphone",
      width: 4284,
      height: 5712,
      orientation: "portrait",
      objectPosition: "55% 26%",
    },
    bio: [
      "Gaurav Kadu is the heart and soul of the multi-genre band Fiddlecraft. Based out of Pune, the band has over 200 original compositions. Experience love, life and loss through their music.",
    ],
    bioHighlight: {
      label: "Latest Releases & Credits",
      content:
        'Fiddlecraft has composed music for popular Amazon Original productions, including The Family Man Season 2 and the Amazon Original movie Unpaused. Their compositions include "Mujh Mai Hai Tu", "Rastey" and "Qayamat Par".',
    },
    upcomingEventSlugs: [],
    socials: {},
  },
  {
    id: "art-mrinal-sippy",
    slug: "mrinal-sippy",
    name: "Mrinal Sippy",
    featured: true,
    verifiedRoleLabel: "Featured Artist · An Intimate Musical Session",
    image: {
      src: "/images/artists/mrinal-sippy.jpg",
      alt: "Official portrait photograph of Mrinal Sippy wearing sunglasses and a light pink long-sleeve shirt",
      width: 1069,
      height: 1600,
      orientation: "portrait",
      objectPosition: "50% 80%",
    },
    bio: [
      "Mrinal Sippy is an Indian independent singer-songwriter, guitarist, composer, and lyricist from Himachal Pradesh, and the frontman of the band Gamak.",
    ],
    upcomingEventSlugs: ["an-intimate-musical-session"],
    socials: {},
  },
  {
    id: "art-ummeed",
    slug: "ummeed",
    name: "Ummeed",
    featured: true,
    verifiedRoleLabel: "Featured Artist · An Intimate Musical Session",
    image: {
      src: "/images/artists/ummeed.jpg",
      alt: "Official photograph of Ummeed smiling with an acoustic guitar beneath the glowing Ummeed neon sign",
      width: 1069,
      height: 1600,
      orientation: "portrait",
      objectPosition: "50% 34%",
    },
    bio: [
      "Ummeed is an Indian singer-songwriter who started his musical journey at the age of 10, performing at school events and local competitions. Exploring different styles of music from an early age helped him develop a versatile musical ear.",
      "He dedicated his life to music, constantly exploring his creativity and ability to compose melodies.",
      "While growing up, Ummeed faced bullying and personal challenges. After grade 10, he spent much of his time in his bedroom studio, learning music production and developing his sound.",
    ],
    upcomingEventSlugs: ["an-intimate-musical-session"],
    socials: {},
  },
  {
    id: "art-danny-ke-dose",
    slug: "danny-ke-dose",
    name: "Danny Ke Dose",
    featured: false,
    image: {
      src: "/images/DannyKeDose.jpeg",
      alt: "Official photograph of Danny Ke Dose performing live with electric guitar",
      width: 1440,
      height: 1800,
      orientation: "portrait",
      objectPosition: "52% 22%",
    },
    bio: [
      "Danny is a singer-songwriter from Gurgaon, Haryana, with a refreshed and unassuming indie-pop songwriting style.",
      'His first original track, "Main Tujhse Hoon", premiered on Zee5 and entered Spotify Editorial playlists. With more than 500K streams, he has released seven singles so far.',
      "He is known for his crowd-pulling solo performances and recently performed his original set at JLN Stadium, New Delhi, sharing the stage with artists including Indian Ocean, Piyush Bhisikar, Samar Mehndi and China.",
    ],
    upcomingEventSlugs: [],
    socials: {
      website: "https://www.dannykedose.com",
    },
  },
  {
    id: "art-vinit-roop-rai",
    slug: "vinit-roop-rai",
    name: "Vinit Roop Rai",
    featured: false,
    image: {
      src: "/images/VinitRoopRai.jpeg",
      alt: "Official photograph of Vinit Roop Rai performing live with acoustic guitar",
      width: 1170,
      height: 1463,
      orientation: "portrait",
      objectPosition: "50% 20%",
    },
    bio: [
      "Vinit Roop Rai is a singer, songwriter and composer whose music blends the five elements of nature with the inspiring majesty of the Himalayas.",
      "With over 1,200 live performances across India and internationally, Vinit has performed everywhere from intimate acoustic sessions to grand stages in cities like Dubai, Dhaka, Mumbai and Delhi.",
      "Drawing inspiration from his roots in Jodhpur, Rajasthan, his compositions blend indie, folk and rock influences.",
      'His albums, Raavan and Pruthvi, showcase his storytelling and musical depth. Tracks like "Raavan", "Himalaya" and "Pruthvi" invite listeners on a journey of self-reflection and connection with nature.',
      "He has also collaborated with renowned brands like Audi and Mercedes and performed at several cultural festivals.",
    ],
    upcomingEventSlugs: [],
    socials: {},
  },
  {
    id: "art-rawnaq",
    slug: "rawnaq",
    name: "Rawnaq",
    featured: false,
    image: {
      src: "/images/Rawnaq.jpeg",
      alt: "Official photograph of Rawnaq singing live at a microphone",
      width: 1170,
      height: 1463,
      orientation: "portrait",
      objectPosition: "50% 22%",
    },
    bio: [
      '"I have a bunch of stories to tell you. Stories of comfort, stories of confusion, stories of self-discovery, being in love, losing love and many more.',
      "Come and sit next to me in this rollercoaster of emotions and let's go on the ride and come back here again or maybe somewhere else.",
      'Let\'s make this beautiful world less bad, together."',
      "Love, Rawnaq.",
    ],
    upcomingEventSlugs: [],
    socials: {},
  },
  {
    id: "art-anshul-riaji",
    slug: "anshul-riaji",
    name: "Anshul Riaji",
    featured: false,
    image: {
      src: "/images/AnshulRiaji.jpeg",
      alt: "Official photograph of Anshul Riaji standing and playing acoustic guitar",
      width: 1200,
      height: 1599,
      orientation: "portrait",
      objectPosition: "45% 10%",
    },
    bio: [
      "Anshul Riaji, also known as Fakira, is a solo busker artist and one of Delhi's first busking artists.",
      "A self-made musician, he composes his own songs, sings them and captures hearts through his performances.",
      "His consistency, dedication and passion for music define his journey. Whether it's raining, scorching heat or cold winter chills, he continues to perform on the streets.",
    ],
    upcomingEventSlugs: [],
    socials: {},
  },
  {
    id: "art-ajay-kaushal",
    slug: "ajay-kaushal",
    name: "Ajay Kaushal",
    featured: false,
    image: {
      src: "/images/AjayKaushal.jpeg",
      alt: "Official photograph of Ajay Kaushal on stage with electric guitar",
      width: 1440,
      height: 1596,
      orientation: "portrait",
      objectPosition: "50% 22%",
    },
    bio: [
      "Ajay Kaushal is a singer-songwriter from Solan, Himachal Pradesh, popularly known as the Rock City.",
      "His musical projects are experimental, exploring different genres that inspire him to listen, create and perform.",
    ],
    upcomingEventSlugs: [],
    socials: {},
  },
];

export const FEATURED_ARTISTS = ARTISTS.filter((artist) => artist.featured);
