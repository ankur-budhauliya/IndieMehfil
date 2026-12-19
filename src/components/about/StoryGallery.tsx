"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { StoryGalleryItem } from "@/data/about";
import { cn } from "@/lib/utils";

interface StoryGalleryProps {
  items: StoryGalleryItem[];
}

function GalleryFrame({
  item,
  aspectClass,
  sizes,
  delay = 0,
  className,
}: {
  item: StoryGalleryItem;
  aspectClass: string;
  sizes: string;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-sm border border-[#080808]/15 bg-[#080808]",
        className
      )}
    >
      <div className={cn("relative w-full overflow-hidden", aspectClass)}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: item.objectPosition ?? "50% 45%" }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
          aria-hidden="true"
        />
      </div>

      <figcaption className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-3 p-4">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#ED1C24]">
            {item.tag}
          </span>
          <span className="mt-0.5 block text-xs font-medium text-white sm:text-sm">
            {item.caption}
          </span>
        </div>
      </figcaption>
    </motion.figure>
  );
}

export function StoryGallery({ items }: StoryGalleryProps) {
  const [heroFrame, candidPortrait, applauseFrame, circleFrame] = items;

  return (
    <div className="space-y-4">
      {heroFrame ? (
        <GalleryFrame
          item={heroFrame}
          aspectClass="aspect-[16/10]"
          sizes="(max-width: 1024px) 100vw, 55vw"
          delay={0}
        />
      ) : null}

      <div className="grid gap-4 sm:grid-cols-12">
        {candidPortrait ? (
          <GalleryFrame
            item={candidPortrait}
            aspectClass="aspect-[3/4] sm:h-full sm:aspect-auto sm:min-h-[340px]"
            sizes="(max-width: 640px) 100vw, 240px"
            delay={0.08}
            className="sm:col-span-5"
          />
        ) : null}

        <div className="grid gap-4 sm:col-span-7">
          {applauseFrame ? (
            <GalleryFrame
              item={applauseFrame}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 380px"
              delay={0.14}
            />
          ) : null}

          {circleFrame ? (
            <GalleryFrame
              item={circleFrame}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 380px"
              delay={0.2}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
