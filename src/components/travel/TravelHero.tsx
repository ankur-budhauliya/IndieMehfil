"use client";

import * as React from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight, Compass } from "lucide-react";
import type { TravelPageData } from "@/types";
import { BrandButton } from "@/components/common/BrandButton";

interface TravelHeroProps {
  hero: TravelPageData["hero"];
}

export function TravelHero({ hero }: TravelHeroProps) {
  const heroRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const slides = hero.backgroundSlides;
  const [slideIndex, setSlideIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  React.useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length]);

  const activeSlide = slides[slideIndex] ?? slides[0];

  function scrollToSection(id: string) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  return (
    <section
      ref={heroRef}
      aria-label="IndieMehfil Travel Projects Hero"
      className="relative flex min-h-[calc(100svh-81px)] flex-col justify-between overflow-hidden bg-[#080808] pt-10 pb-6 sm:pt-14 sm:pb-8 lg:min-h-[calc(100svh-89px)]"
    >
      {/* Rotating Multi-Environment Background Slideshow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: imageY, scale: imageScale }
          }
          className="relative h-full w-full will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.src}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                priority
                sizes="100vw"
                style={{
                  objectPosition: activeSlide.objectPosition ?? "50% 50%",
                }}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Directional Dark & Midnight Blue Scrims preserving readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#17252C]/60 to-[#080808]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/55 via-transparent to-[#080808]/92" />
      </div>

      {/* Top Spacer */}
      <div className="hidden lg:block" aria-hidden="true" />

      {/* Main Editorial Hero Composition */}
      <div className="container-editorial relative z-10 my-auto py-8 sm:py-12">
        <div className="max-w-4xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex items-center gap-3 sm:mb-6"
          >
            <span className="h-[2px] w-8 bg-[#D6A64B]" aria-hidden="true" />
            <span className="label-eyebrow text-[#E8DFD0]">
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-hero text-white"
          >
            <span className="block">{hero.headlineLine1}</span>
            <span className="block">
              {hero.headlineLine2Prefix}{" "}
              <span className="text-[#ED1C24]">{hero.headlineHighlight}</span>
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed font-light text-[#E8DFD0] sm:mt-6 sm:text-xl"
          >
            {hero.supportingText}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <BrandButton
              href="#featured-projects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </BrandButton>

            <BrandButton
              href="#music-experience"
              variant="outline-dark"
              size="lg"
              className="w-full border-[#E8DFD0]/35 text-[#E8DFD0] hover:border-[#D6A64B] hover:text-white sm:w-auto"
            >
              <span>{hero.secondaryCtaLabel}</span>
            </BrandButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Multi-Environment Indicator + Scroll Button */}
      <div className="container-editorial relative z-10">
        <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D6A64B]">
              <Compass
                className="h-3.5 w-3.5 text-[#D6A64B]"
                aria-hidden="true"
              />
              <span>Coastlines · Forests · Mountains · Gatherings</span>
            </div>

            {slides.length > 1 ? (
              <div
                className="hidden items-center gap-1.5 sm:flex"
                aria-label="Hero backdrop frames"
              >
                {slides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Show scene ${idx + 1}`}
                    className={
                      idx === slideIndex
                        ? "h-1.5 w-6 rounded-full bg-[#ED1C24] transition-all"
                        : "h-1.5 w-2 rounded-full bg-white/30 transition-all hover:bg-white/60"
                    }
                  />
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("more-than-a-trip")}
            aria-label="Scroll to Travel Projects introduction"
            className="group inline-flex shrink-0 items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
          >
            <span>Scroll</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-[#D6A64B]">
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown
                  className="h-4 w-4 text-[#D6A64B]"
                  aria-hidden="true"
                />
              </motion.span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
