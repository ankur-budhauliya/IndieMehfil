import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { editorialService } from "@/services";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { ArtistSubmissionDialog } from "@/components/artists/ArtistSubmissionDialog";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Story — Independent Music & Intimate Mehfils",
  description:
    "Discover the philosophy behind IndieMehfil—uniting independent artists and listeners for intimate live music performances and authentic musical mehfils.",
  path: "/about",
  image: "/images/sukh.jpg",
  imageAlt: "Sukh, founder of IndieMehfil, seated at a microphone beside the glowing IndieMehfil stage box",
});

const STORY_HIGHLIGHTS = [
  {
    id: "story-photo-01",
    src: "/images/DAR00159.JPG",
    alt: "Packed IndieMehfil room cheering behind musicians holding acoustic and red electric guitars",
    tag: "The Community",
    caption: "Rooms filled with listeners who came to truly listen",
    objectPosition: "50% 35%",
  },
  {
    id: "story-photo-02",
    src: "/images/Gaurav+Sukh.JPG",
    alt: "Sukh, founder of IndieMehfil, standing alongside Gaurav Kadu of Fiddlecraft",
    tag: "With Artists",
    caption: "Sukh alongside Fiddlecraft (Gaurav Kadu)",
    objectPosition: "50% 28%",
  },
  {
    id: "story-photo-03",
    src: "/images/DSC03582.JPG",
    alt: "IndieMehfil artists and organizers gathered outdoors under festive lights",
    tag: "Shared Evenings",
    caption: "Artists and hosts gathering under evening lights",
    objectPosition: "50% 35%",
  },
];

export default async function AboutPage() {
  const [pillars, aboutContent] = await Promise.all([
    editorialService.getManifestoPillars(),
    editorialService.getAboutContent(),
  ]);

  return (
    <>
      {/* Editorial Hero with Subtle Stage Photography */}
      <section className="relative overflow-hidden bg-[#080808] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/DSC_0026.JPG"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_46%] opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/88 to-[#080808]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-transparent to-[#080808]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
              <span className="h-2 w-2 rounded-full bg-[#ED1C24]" />
              {aboutContent.eyebrow}
            </span>
            <h1 className="text-hero text-white">
              {aboutContent.headingPrimary}{" "}
              <span className="text-[#ED1C24]">
                {aboutContent.headingHighlight}
              </span>
            </h1>
            <p className="text-lg leading-relaxed text-[#D1CCC7]">
              {aboutContent.leadDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated Founder Section */}
      <section
        id="founder"
        aria-labelledby="founder-heading"
        className="border-t border-white/12 bg-[#080808] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Prominent Founder Photograph */}
              <div className="lg:col-span-7">
                <figure className="group relative overflow-hidden rounded-sm border border-white/15 bg-[#141414] transition-colors duration-300 hover:border-[#ED1C24]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src="/images/sukh.jpg"
                      alt="Sukh, founder of IndieMehfil, sitting on a stool at a microphone before a lit brick archway beside the illuminated IndieMehfil stage box and an acoustic guitar"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-[50%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 border-t border-white/12 bg-[#141414] px-5 py-3.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F3F0]/85">
                      Sukh · Founder, IndieMehfil
                    </span>
                    <span
                      className="h-1.5 w-1.5 shrink-0 bg-[#ED1C24]"
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </div>

              {/* Editorial Founder Introduction */}
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <span className="label-eyebrow text-[#ED1C24]">
                      The Mind Behind IndieMehfil
                    </span>
                  </div>

                  <h2
                    id="founder-heading"
                    className="heading-section text-white"
                  >
                    Meet the <span className="text-[#ED1C24]">Founder</span>
                  </h2>
                </div>

                <div
                  className="h-[2px] w-12 bg-[#ED1C24]"
                  aria-hidden="true"
                />

                <div className="space-y-4 text-base leading-relaxed text-[#F5F3F0]/82">
                  <p>
                    IndieMehfil was founded by{" "}
                    <strong className="font-semibold text-white">Sukh</strong>{" "}
                    from a love for independent music, meaningful connections,
                    and the magic of live experiences.
                  </p>
                  <p>
                    {aboutContent.paragraphs[0]?.text}
                  </p>
                  <p>
                    {aboutContent.paragraphs[1]?.text}
                  </p>
                </div>

                <blockquote className="border-l-2 border-[#ED1C24] pl-4 font-editorial text-lg italic leading-relaxed text-white/92">
                  &ldquo;{aboutContent.pullQuote}&rdquo;
                </blockquote>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Off-White Ethos Band */}
      <section className="bg-[#F5F3F0] py-20 text-[#080808]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Ethos"
            title="How Every Mehfil Feels"
            theme="light"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-sm border border-[#080808]/12 bg-white p-7"
              >
                <span className="font-mono text-sm font-bold text-[#ED1C24]">
                  {pillar.number}
                </span>
                <h2 className="mt-3 font-display text-3xl text-[#080808] uppercase">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#080808]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authentic Community Moments Band */}
      <section className="border-t border-white/12 bg-[#141414] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Inside The Gatherings"
            title="Artists, Rooms & Shared Nights"
            description="Real moments from the independent musicians and listeners who give IndieMehfil its warmth."
            actionHref="/gallery"
            actionLabel="Explore Full Gallery"
            theme="dark"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STORY_HIGHLIGHTS.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-sm border border-white/12 bg-[#080808] transition-colors duration-300 hover:border-[#ED1C24]"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectPosition: photo.objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t border-white/10 p-4">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
                    {photo.tag}
                  </span>
                  <p className="mt-1 text-sm text-[#F5F3F0]/85">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex justify-end md:hidden">
            <BrandButton href="/gallery" variant="outline-dark" size="md">
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BrandButton>
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section id="host-room" className="border-t border-white/12 bg-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-sm border border-white/15 bg-[#242424] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ED1C24]">
                Collaborate With Us
              </span>
              <h2 className="font-display text-3xl text-white uppercase sm:text-4xl">
                Bring Your Sound or Space to IndieMehfil
              </h2>
              <p className="text-base leading-relaxed text-[#D1CCC7]">
                We collaborate with independent musicians, cultural venues, and
                intimate listening spaces to create memorable musical evenings.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <ArtistSubmissionDialog triggerLabel="Pitch an Act" />
              <BrandButton
                href="/contact?subject=venue-partnership"
                variant="outline-dark"
                size="lg"
              >
                Contact Us
              </BrandButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
