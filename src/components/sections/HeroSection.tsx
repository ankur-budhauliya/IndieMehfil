"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { BrandButton } from "@/components/common/BrandButton";

interface HeroSectionProps {
  /** Optional ambient loop video path (e.g. "/videos/mehfil-reel.mp4") */
  videoSrc?: string;
}

export function HeroSection({ videoSrc }: HeroSectionProps) {
  const heroRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  function handleScrollDown() {
    const target = document.getElementById("after-hero");
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      window.scrollBy({
        top: window.innerHeight * 0.9,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  return (
    <section
      ref={heroRef}
      aria-label="IndieMehfil Hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#080808] pt-28 pb-8 sm:pt-32 sm:pb-10"
    >
      {/* Background Media Layer (Image + Video-Ready Container) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: imageY, scale: imageScale }
          }
          className="relative h-full w-full will-change-transform"
        >
          {videoSrc ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/images/DAR00156.JPG"
              className="h-full w-full object-cover"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : (
            <Image
              src="/images/DAR00156.JPG"
              alt="Independent guitarists performing live surrounded by a cheering IndieMehfil crowd"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[56%_46%] sm:object-[50%_40%]"
            />
          )}
        </motion.div>

        {/* Directional Gradient Scrims preserving photo vibrancy & typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/78 via-[#080808]/42 to-[#080808]/12" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/45 via-transparent to-[#080808]/80" />
      </div>

      {/* Spacer for clean vertical balance beneath fixed navbar */}
      <div className="hidden lg:block" aria-hidden="true" />

      {/* Main Editorial Hero Content */}
      <div className="container-editorial relative z-10 my-auto py-8 sm:py-12">
        <div className="max-w-4xl space-y-6 sm:space-y-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-[2px] w-7 bg-[#ED1C24]" aria-hidden="true" />
            <span className="text-eyebrow text-[#F5F3F0]">
              An Independent Music Movement
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-hero text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]"
          >
            Where Music Finds{" "}
            <span className="block text-[#ED1C24]">
              Its People.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-xl text-base leading-relaxed text-[#F5F3F0] drop-shadow-[0_1px_12px_rgba(0,0,0,0.7)] sm:text-xl"
          >
            Not just another gig. A gathering of{" "}
            <span className="text-editorial-accent text-white">
              artists, stories and souls.
            </span>
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center sm:gap-4"
          >
            <BrandButton
              href="/events"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Explore Mehfils</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BrandButton>
            <BrandButton
              href="/about"
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Discover Our World</span>
            </BrandButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Subtle Edition Stamp */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.18 }}
        className="container-editorial relative z-10 flex items-end justify-between border-t border-white/15 pt-5"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to explore IndieMehfil"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-sm border border-white/25 transition-colors group-hover:border-[#ED1C24]">
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { y: [-2, 2, -2] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
            </motion.span>
          </span>
          <span>Scroll to Listen</span>
        </button>

        <p className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 sm:block">
          Mumbai · Delhi · Bengaluru · Jaipur · Pune
        </p>
      </motion.div>
    </section>
  );
}
