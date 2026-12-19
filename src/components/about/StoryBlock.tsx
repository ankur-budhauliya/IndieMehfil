"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { StoryParagraph } from "@/data/about";
import { BrandButton } from "@/components/common/BrandButton";

interface StoryBlockProps {
  title: string;
  pullQuote: string;
  paragraphs: StoryParagraph[];
}

export function StoryBlock({ title, pullQuote, paragraphs }: StoryBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col justify-between space-y-8"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-6 bg-[#ED1C24]" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#080808]/75">
            {title}
          </h3>
        </div>

        <blockquote className="border-l-2 border-[#ED1C24] pl-5 font-editorial text-xl leading-snug italic text-[#080808] sm:text-2xl">
          “{pullQuote}”
        </blockquote>

        <div className="space-y-4">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph.id}
              className="text-base leading-relaxed text-[#080808]/80"
            >
              {paragraph.text}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-[#080808]/15 pt-6">
        <BrandButton href="/about" variant="obsidian" size="md">
          <span>Read Our Story</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </BrandButton>
        <BrandButton href="/gallery" variant="text-light" size="md">
          <span>See Moments From the Room</span>
        </BrandButton>
      </div>
    </motion.div>
  );
}
