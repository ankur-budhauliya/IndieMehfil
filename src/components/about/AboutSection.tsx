import type { AboutContent } from "@/data/about";
import { MotionReveal } from "@/components/common/MotionReveal";
import { StoryBlock } from "./StoryBlock";
import { StoryGallery } from "./StoryGallery";
import { PhilosophyCard } from "./PhilosophyCard";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="our-story"
      aria-labelledby="about-section-heading"
      className="overflow-hidden"
    >
      {/* Off-White Editorial Storytelling Surface */}
      <div className="section-offwhite section-spacing">
        <div className="container-editorial">
          <MotionReveal>
            <div className="max-w-4xl space-y-4 border-b border-[#080808]/15 pb-10">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                  aria-hidden="true"
                />
                <span className="label-eyebrow text-[#080808]/75">
                  {content.eyebrow}
                </span>
              </div>

              <h2
                id="about-section-heading"
                className="heading-hero text-[#080808]"
              >
                {content.headingPrimary}{" "}
                <span className="block text-[#ED1C24] sm:inline">
                  {content.headingHighlight}
                </span>
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-[#080808]/80 sm:text-xl">
                {content.leadDescription}
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <StoryBlock
                title={content.storyTitle}
                pullQuote={content.pullQuote}
                paragraphs={content.paragraphs}
              />
            </div>

            <div className="lg:col-span-7">
              <StoryGallery items={content.gallery} />
            </div>
          </div>
        </div>
      </div>

      {/* Dark Contrast Philosophy Band */}
      <div className="section-dark bg-grain border-t border-white/12 py-16 sm:py-20 lg:py-24">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col gap-4 border-b border-white/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <span className="label-eyebrow text-[#ED1C24]">
                  {content.philosophyEyebrow}
                </span>
                <h3 className="heading-section text-white">
                  {content.philosophyHeading}
                </h3>
              </div>
              <p className="font-editorial text-lg italic text-[#F5F3F0]/75">
                Artists, listeners, and shared silence.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {content.philosophyItems.map((item, idx) => (
              <PhilosophyCard key={item.code} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
