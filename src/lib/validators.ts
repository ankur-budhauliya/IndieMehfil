import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export const artistSubmissionSchema = z.object({
  artistName: z
    .string()
    .trim()
    .min(2, "Artist or collective name is required.")
    .max(80, "Keep the name under 80 characters."),
  contactEmail: z.string().trim().email("Provide a valid contact email."),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city.")
    .max(60, "Keep the city under 60 characters."),
  genre: z.string().trim().min(2, "Select or enter your primary sound."),
  demoUrl: z
    .string()
    .trim()
    .url("Include a valid live video or audio URL (https://...)."),
  pitch: z
    .string()
    .trim()
    .min(20, "Tell us about your live setup in at least 20 characters.")
    .max(500, "Keep your pitch under 500 characters."),
});

export type ArtistSubmissionFormValues = z.infer<typeof artistSubmissionSchema>;

export const CONTACT_SUBJECTS = [
  { value: "general", label: "General Enquiry" },
  { value: "artist-collaboration", label: "Artist Collaboration" },
  { value: "venue-partnership", label: "Event & Venue Partnership" },
  { value: "brand-sponsorship", label: "Brand & Sponsorship Enquiry" },
  { value: "travel-projects", label: "Travel Projects Enquiry" },
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.enum([
    "general",
    "artist-collaboration",
    "venue-partnership",
    "brand-sponsorship",
    "travel-projects",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your enquiry.")
    .max(1500, "Message must be under 1500 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
