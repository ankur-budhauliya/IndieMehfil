import { Suspense } from "react";
import type { Metadata } from "next";
import { ExternalLink, Handshake, Mail, MapPin, Mic2, Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { CONTACT_SUBJECTS, type ContactFormValues } from "@/lib/validators";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Live Music Collaborations & Enquiries",
  description:
    "Connect with IndieMehfil at info@indiemehfil.com or +91 7009755135 for live music performances, independent artist collaborations, venue partnerships, and travel projects.",
  path: "/contact",
});

const ENQUIRY_CHANNELS = [
  {
    id: "general",
    icon: Mail,
    code: "01",
    title: "General Enquiries",
    description:
      "Questions about upcoming mehfils, listener access, press requests, or community stories.",
  },
  {
    id: "artist-collaboration",
    icon: Mic2,
    code: "02",
    title: "Artist Collaborations",
    description:
      "Independent musicians, bands, and storytellers looking to perform intimate original sets.",
  },
  {
    id: "venue-partnership",
    icon: MapPin,
    code: "03",
    title: "Event & Venue Partnerships",
    description:
      "Studios, heritage courtyards, rooftops, and independent listening spaces open to hosting.",
  },
  {
    id: "brand-sponsorship",
    icon: Sparkles,
    code: "04",
    title: "Brand & Sponsorship Enquiries",
    description:
      "Culturally aligned brands supporting independent music without compromising room intimacy.",
  },
];

const validSubjects = new Set<string>(CONTACT_SUBJECTS.map((s) => s.value));

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const resolved = await searchParams;
  const candidate = resolved.subject;
  const initialSubject: ContactFormValues["subject"] =
    candidate && validSubjects.has(candidate)
      ? (candidate as ContactFormValues["subject"])
      : "general";

  return <ContactForm initialSubject={initialSubject} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const verifiedSocials = Object.entries(siteConfig.socials).filter(([, url]) =>
    Boolean(url)
  );

  return (
    <>
      {/* Contact Hero */}
      <section className="border-b border-white/12 bg-[#080808] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#ED1C24]" aria-hidden="true" />
              <span className="label-eyebrow text-[#F5F3F0]">
                Contact IndieMehfil
              </span>
            </div>

            <h1 className="text-hero text-white">
              Let’s Build A{" "}
              <span className="text-[#ED1C24]">Mehfil Together.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#F5F3F0]/85 sm:text-xl">
              Whether you are an independent artist with an unheard set, a space
              with acoustic soul, or a partner who believes in live music—we’d
              love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Channels + Interactive Form */}
      <SectionContainer surface="midnight">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-2">
              <span className="label-eyebrow text-[#ED1C24]">
                How We Collaborate
              </span>
              <h2 className="heading-section text-white">Enquiry Channels</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {ENQUIRY_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.id}
                    className="rounded-sm border border-white/12 bg-[#242424] p-5 transition-colors hover:border-[#ED1C24]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#ED1C24]">
                        {channel.code}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#888888]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-2xl tracking-[0.02em] text-white uppercase">
                      {channel.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F3F0]/75">
                      {channel.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Direct Official Contact & Social Channels */}
            <div className="space-y-4 rounded-sm border border-white/12 bg-[#242424]/60 p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#ED1C24]">
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Direct Contact</span>
              </div>

              <div className="space-y-2.5 text-sm text-[#F5F3F0]">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#ED1C24]"
                >
                  <Mail className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
                <a
                  href={siteConfig.contactPhoneHref}
                  className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#ED1C24]"
                >
                  <Phone className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                  <span>{siteConfig.contactPhone}</span>
                </a>
              </div>

              {verifiedSocials.length > 0 ? (
                <div className="flex flex-wrap gap-4 border-t border-white/10 pt-3">
                  {verifiedSocials.map(([platform, url]) =>
                    url ? (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-[#ED1C24]"
                      >
                        <span>{platform}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null
                  )}
                </div>
              ) : (
                <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-[#888888]">
                  Official social links will be linked here once verified
                  handles are added.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[540px] animate-pulse rounded-sm border border-white/12 bg-[#242424]" />
              }
            >
              <ContactFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
