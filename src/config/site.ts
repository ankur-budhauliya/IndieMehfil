export const siteConfig = {
  name: "IndieMehfil",
  tagline: "Where Music Finds Its People.",
  description:
    "An independent music platform organizing intimate live musical sessions, artist performances, and musical gatherings.",
  contactEmail: "info@indiemehfil.com",
  contactPhone: "+91 7009755135",
  contactPhoneHref: "tel:+917009755135",
  genres: [
    { code: "indie-folk", label: "Indie Folk" },
    { code: "acoustic", label: "Acoustic" },
    { code: "singer-songwriter", label: "Singer-Songwriter" },
    { code: "neo-ghazal", label: "Neo-Ghazal" },
    { code: "post-rock", label: "Post-Rock" },
    { code: "electronic", label: "Electronic" },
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
};
