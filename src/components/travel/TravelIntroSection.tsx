"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { TravelPageData } from "@/types";
import { MotionReveal } from "@/components/common/MotionReveal";

interface TravelIntroSectionProps {
  intro: TravelPageData["intro"];
}

export function TravelIntroSection({ intro }: TravelIntroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="more-than-a-trip"
      className="section-spacing border-b border-[#080808]/12 bg-[#E8DFD0] text-[#080808]"
      aria-labelledby="travel-intro-heading"
    >
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Storytelling Copy */}
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                aria-hidden="true"
              />
              <span className="label-eyebrow text-[#17252C]">
                {intro.eyebrow}
              </span>
            </div>

            <h2
              id="travel-intro-heading"
              className="heading-section text-[#080808]"
            >
              {intro.headingLine1}{" "}
              <span className="text-[#ED1C24]">{intro.headingHighlight}</span>
            </h2>

            <div className="space-y-4">
              {intro.paragraphs.map((paragraph, idx) =>
                idx === 0 ? (
                  <p
                    key={idx}
                    className="border-l-2 border-[#ED1C24] pl-4 font-editorial text-xl italic text-[#080808] sm:text-2xl"
                  >
                    {paragraph}
                  </p>
                ) : (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[#080808]/85 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </MotionReveal>

          {/* Split Multi-Environment Composition: Coastal Sunset + Open-Air Session */}
          <div className="grid items-start gap-5 sm:grid-cols-12 lg:col-span-7">
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group self-start overflow-hidden rounded-sm border border-[#080808]/15 bg-[#080808] sm:col-span-7"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={intro.leadImage.src}
                  alt={intro.leadImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  style={{
                    objectPosition: intro.leadImage.objectPosition ?? "50% 50%",
                  }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="border-t border-white/10 bg-[#17252C] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8DFD0]">
                {intro.leadCaption}
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group self-start overflow-hidden rounded-sm border border-[#080808]/15 bg-[#080808] sm:col-span-5 sm:mt-8"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5]">
                <Image
                  src={intro.secondaryImage.src}
                  alt={intro.secondaryImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  style={{
                    objectPosition:
                      intro.secondaryImage.objectPosition ?? "50% 45%",
                  }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="border-t border-white/10 bg-[#242424] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D6A64B]">
                {intro.secondaryCaption}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
