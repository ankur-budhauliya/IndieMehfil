"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Compass } from "lucide-react";
import type { TravelPageData } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { MotionReveal } from "@/components/common/MotionReveal";
import { cn } from "@/lib/utils";

interface DestinationGallerySectionProps {
  section: TravelPageData["destinationsSection"];
}

function getEnvironmentSpan(index: number): string {
  // Balanced 12-column asymmetrical grid across 6 diverse landscapes:
  // Row 1: 7 + 5 | Row 2: 5 + 7 | Row 3: 6 + 6
  if (index === 0) return "md:col-span-7";
  if (index === 1) return "md:col-span-5";
  if (index === 2) return "md:col-span-5";
  if (index === 3) return "md:col-span-7";
  return "md:col-span-6";
}

export function DestinationGallerySection({
  section,
}: DestinationGallerySectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionContainer
      id="destinations"
      surface="midnight"
      className="border-t border-white/12"
      aria-labelledby="destinations-heading"
    >
      <MotionReveal>
        <div className="flex flex-col gap-5 border-b border-white/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#D6A64B]"
                aria-hidden="true"
              />
              <span className="label-eyebrow text-[#D6A64B]">
                {section.eyebrow}
              </span>
            </div>

            <h2 id="destinations-heading" className="heading-section text-white">
              Every Destination Has a{" "}
              <span className="text-[#ED1C24]">Soundtrack.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#E8DFD0]/80 sm:text-base">
            {section.description}
          </p>
        </div>
      </MotionReveal>

      <div className="mt-10 grid gap-5 md:grid-cols-12">
        {section.environments.map((env, idx) => (
          <motion.figure
            key={env.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.5,
              delay: (idx % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "group flex flex-col overflow-hidden rounded-sm border border-white/12 bg-[#242424] transition-colors duration-300 hover:border-[#D6A64B]",
              getEnvironmentSpan(idx)
            )}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080808] md:aspect-auto md:h-[340px] lg:h-[380px]">
              <Image
                src={env.image.src}
                alt={env.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                style={{
                  objectPosition: env.image.objectPosition ?? "50% 48%",
                }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <figcaption className="flex flex-1 items-start gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
              <Compass
                className="mt-1 h-4 w-4 shrink-0 text-[#ED1C24]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h3 className="font-display text-2xl leading-none tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#D6A64B] sm:text-3xl">
                  {env.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#E8DFD0]/80">
                  {env.caption}
                </p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </SectionContainer>
  );
}
