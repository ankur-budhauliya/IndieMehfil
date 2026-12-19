"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Mountain,
  Music2,
} from "lucide-react";
import type { TravelProject } from "@/types";
import { BrandButton } from "@/components/common/BrandButton";
import { MotionReveal } from "@/components/common/MotionReveal";
import { cn } from "@/lib/utils";

interface SpitiCircuitFeatureProps {
  project: TravelProject;
}

const highlightIcons = [Music2, Compass, Calendar, Mountain];

function getStopGridSpan(index: number): string {
  // Balanced 12-column asymmetrical rhythm across the project's 8 stops:
  // Row 1: 7 + 5 | Row 2: 5 + 7 | Row 3: 4 + 4 + 4 | Row 4: 12
  if (index === 0) return "md:col-span-7";
  if (index === 1) return "md:col-span-5";
  if (index === 2) return "md:col-span-5";
  if (index === 3) return "md:col-span-7";
  if (index === 4 || index === 5 || index === 6) return "md:col-span-4";
  return "md:col-span-12";
}

export function SpitiCircuitFeature({ project }: SpitiCircuitFeatureProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={project.id}
      aria-labelledby={`${project.id}-heading`}
      className="section-spacing bg-[#17252C] text-white"
    >
      <div className="container-editorial space-y-12 lg:space-y-16">
        {/* Top Editorial Header Row */}
        <MotionReveal>
          <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-block bg-[#ED1C24] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                  {project.editionBadge}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D6A64B]">
                  {project.tagline}
                </span>
              </div>

              <h2
                id={`${project.id}-heading`}
                className="font-display text-5xl leading-[0.92] tracking-[0.02em] text-white uppercase sm:text-7xl lg:text-[84px]"
              >
                {project.name}
              </h2>

              <p className="font-editorial text-xl italic text-[#E8DFD0] sm:text-2xl">
                “{project.subtitle}”
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-[#E8DFD0]/80 sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D6A64B]">
                Theme
              </span>
              <p className="font-display text-2xl tracking-[0.04em] text-[#E8DFD0] uppercase sm:text-3xl">
                {project.theme}
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Cinematic Project Panorama Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-sm border border-[#D6A64B]/30 bg-[#080808]"
        >
          <div className="relative min-h-[300px] w-full overflow-hidden sm:aspect-[16/8]">
            <Image
              src={project.images.hero.src}
              alt={project.images.hero.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              style={{
                objectPosition: project.images.hero.objectPosition ?? "50% 48%",
              }}
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/15 sm:from-[#080808]/88 sm:via-[#080808]/20 sm:to-[#080808]/15"
              aria-hidden="true"
            />

            <div className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-4 sm:right-8 sm:bottom-7 sm:left-8 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D6A64B]">
                  Featured Chapter · {project.dateLabel}
                </span>
                <p className="font-display text-2xl tracking-[0.02em] text-white uppercase sm:text-4xl">
                  {project.destination}
                </p>
              </div>

              <BrandButton
                href={`#${project.id}-stops`}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>Explore {project.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BrandButton>
            </div>
          </div>

          {/* Factual Project Pillars Strip */}
          <div className="grid divide-y divide-white/10 border-t border-white/12 bg-[#080808] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {project.musicExperienceDetails.map((highlight, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={highlight.label} className="space-y-2 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[#D6A64B]">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                      Journey Element
                    </span>
                  </div>
                  <h3 className="font-display text-2xl leading-tight tracking-[0.02em] text-white uppercase">
                    {highlight.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#E8DFD0]/75 sm:text-sm">
                    {highlight.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Project-Specific Route Stops (Clearly Scoped to This Edition) */}
        {project.stops.length > 0 ? (
          <div id={`${project.id}-stops`} className="space-y-8 pt-2">
            <div className="flex flex-col gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <span className="label-eyebrow text-[#D6A64B]">
                  Route Stops · {project.name}
                </span>
                <h3 className="font-display text-3xl tracking-[0.02em] text-white uppercase sm:text-5xl">
                  Destinations on the {project.name}
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#E8DFD0]/80 sm:text-sm">
                Curated stops specifically for this Himalayan edition—each
                future travel project explores its own distinct region and
                stops.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-12">
              {project.stops.map((stop, idx) => {
                const spanClass = getStopGridSpan(idx);
                const isFullPanorama = idx === project.stops.length - 1;

                return (
                  <motion.figure
                    key={stop.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.5,
                      delay: (idx % 3) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "group flex flex-col overflow-hidden rounded-sm border border-white/15 bg-[#080808] transition-colors duration-300 hover:border-[#D6A64B]",
                      spanClass
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-[#080808]",
                        isFullPanorama
                          ? "aspect-[4/3] md:aspect-[21/9]"
                          : idx === 0 || idx === 3
                            ? "aspect-[4/3] md:aspect-[16/10]"
                            : "aspect-[4/3]"
                      )}
                    >
                      <Image
                        src={stop.image.src}
                        alt={stop.image.alt}
                        fill
                        sizes={
                          isFullPanorama
                            ? "(max-width: 768px) 100vw, 1280px"
                            : "(max-width: 768px) 100vw, 50vw"
                        }
                        style={{
                          objectPosition:
                            stop.image.objectPosition ?? "50% 48%",
                        }}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    <figcaption className="flex flex-1 items-center justify-between gap-4 border-t border-white/12 px-5 py-4 sm:px-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-[#ED1C24]"
                            aria-hidden="true"
                          />
                          <h4 className="font-display text-2xl leading-none tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#D6A64B] sm:text-3xl">
                            {stop.name}
                          </h4>
                        </div>
                        <p className="font-editorial text-sm italic text-[#E8DFD0]/85 sm:text-base">
                          {stop.caption}
                        </p>
                      </div>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
