"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { TravelPageData } from "@/types";
import { MotionReveal } from "@/components/common/MotionReveal";

interface MusicExperienceSectionProps {
  section: TravelPageData["musicExperienceSection"];
}

export function MusicExperienceSection({
  section,
}: MusicExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="music-experience"
      aria-labelledby="music-experience-heading"
      className="section-spacing border-t border-white/12 bg-[#17252C] text-white"
    >
      <div className="container-editorial">
        <MotionReveal>
          <div className="max-w-3xl space-y-3 border-b border-white/15 pb-8">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
                aria-hidden="true"
              />
              <span className="label-eyebrow text-[#D6A64B]">
                {section.eyebrow}
              </span>
            </div>

            <h2
              id="music-experience-heading"
              className="heading-section text-white"
            >
              The Soundtrack of{" "}
              <span className="text-[#D6A64B]">The Journey.</span>
            </h2>
          </div>
        </MotionReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {section.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group overflow-hidden rounded-sm border border-white/15 bg-[#080808] transition-colors duration-300 hover:border-[#D6A64B]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{
                    objectPosition: item.image.objectPosition ?? "50% 45%",
                  }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-3 border-t border-white/12 p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold tracking-[0.14em] text-[#ED1C24]">
                    {item.letter}.
                  </span>
                  <h3 className="font-display text-3xl leading-none tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#D6A64B] sm:text-4xl">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-lg text-sm leading-relaxed text-[#E8DFD0]/85 sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
