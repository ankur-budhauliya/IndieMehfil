import { z } from "zod";

export const bookingSchema = z.object({
  tierId: z.string().min(1, "Please select a ticket tier."),
  quantity: z
    .number()
    .int()
    .min(1, "Select at least 1 pass.")
    .max(6, "Maximum 6 passes per reservation."),
  attendeeName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be under 80 characters."),
  attendeeEmail: z
    .string()
    .trim()
    .email("Enter a valid email for your e-pass."),
  attendeePhone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s-]{10,15}$/,
      "Enter a valid 10-15 digit phone number for venue dispatch."
    ),
  specialNotes: z
    .string()
    .max(240, "Notes must be under 240 characters.")
    .optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  preferredCity: z.enum([
    "all",
    "mumbai",
    "delhi",
    "bengaluru",
    "jaipur",
    "pune",
    "goa",
  ]),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export const artistSubmissionSchema = z.object({
  artistName: z
    .string()
    .trim()
    .min(2, "Artist or collective name is required.")
    .max(80, "Keep the name under 80 characters."),
  contactEmail: z
    .string()
    .trim()
    .email("Provide a valid contact email."),
  city: z.enum(["mumbai", "delhi", "bengaluru", "jaipur", "pune", "goa"]),
  genre: z.enum([
    "indie-folk",
    "synth-pop",
    "post-rock",
    "electronic",
    "neo-ghazal",
    "acoustic",
  ]),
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
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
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
