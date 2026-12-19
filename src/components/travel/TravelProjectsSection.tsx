"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { TravelProjectsContent } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";

interface TravelProjectsSectionProps {
  content: TravelProjectsContent;
}

export function TravelProjectsSection({ content }: TravelProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [primaryFormat, secondaryFormat, tertiaryFormat] = content.formats;

  return (
    <SectionContainer
      id="travel-projects"
      surface="charcoal"
      className="border-y border-white/12"
      aria-labelledby="travel-projects-heading"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Narrative Column */}
        <MotionReveal className="space-y-6 lg:col-span-5">
          <div className="inline-flex items-center gap-2.5">
            <span
              className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
              aria-hidden="true"
            />
            <span className="label-eyebrow text-[#F5F3F0]/75">
              {content.eyebrow}
            </span>
          </div>

          <h2
            id="travel-projects-heading"
            className="heading-section text-white"
          >
            {content.headingPrimary}{" "}
            <span className="text-[#ED1C24]">{content.headingHighlight}</span>
          </h2>

          <p className="text-base leading-relaxed text-[#F5F3F0]/85 sm:text-lg">
            {content.intro}
          </p>

          <blockquote className="border-l-2 border-[#ED1C24] pl-4 font-editorial text-lg italic text-white/90">
            “{content.storyQuote}”
          </blockquote>

          <div className="space-y-3 border-t border-white/12 pt-5">
            {content.formats.map((format) => (
              <div
                key={format.id}
                className="flex items-center justify-between gap-4 border-b border-white/8 pb-3 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#ED1C24]">
                    {format.code}
                  </span>
                  <span className="font-display text-xl tracking-[0.02em] text-white uppercase">
                    {format.title}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888]">
                  {format.statusLabel}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <BrandButton href="/travel-projects" variant="primary" size="lg">
              <span>Explore Travel Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BrandButton>
            <BrandButton
              href="/contact?subject=travel-projects"
              variant="outline-dark"
              size="lg"
            >
              <span>Partner With Us</span>
            </BrandButton>
          </div>
        </MotionReveal>

        {/* Right Asymmetrical Photography Composition */}
        <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
          {primaryFormat ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-sm border border-white/15 bg-[#080808] sm:col-span-12"
            >
              <Link
                href="/travel-projects"
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={primaryFormat.image.src}
                    alt={primaryFormat.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    style={{
                      objectPosition:
                        primaryFormat.image.objectPosition ?? "50% 40%",
                    }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-3 p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      {primaryFormat.formatLabel} · {primaryFormat.statusLabel}
                    </span>
                    <h3 className="mt-1 font-display text-2xl tracking-[0.02em] text-white uppercase sm:text-3xl">
                      {primaryFormat.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ) : null}

          {[secondaryFormat, tertiaryFormat]
            .filter(Boolean)
            .map((format, idx) => (
              <motion.div
                key={format.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 * (idx + 1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-sm border border-white/15 bg-[#080808] sm:col-span-6"
              >
                <Link
                  href="/travel-projects"
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={format.image.src}
                      alt={format.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      style={{
                        objectPosition:
                          format.image.objectPosition ?? "50% 45%",
                      }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="absolute right-0 bottom-0 left-0 p-4">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#ED1C24]">
                      {format.formatLabel}
                    </span>
                    <p className="mt-0.5 font-display text-xl tracking-[0.02em] text-white uppercase">
                      {format.title}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
        </div>
      </div>
    </SectionContainer>
  );
}
