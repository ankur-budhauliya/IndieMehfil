"use client";

import { motion, useReducedMotion } from "motion/react";
import type { PhilosophyItem } from "@/data/about";
import { cn } from "@/lib/utils";

interface PhilosophyCardProps {
  item: PhilosophyItem;
  index: number;
  className?: string;
}

export function PhilosophyCard({
  item,
  index,
  className,
}: PhilosophyCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={cn(
        "group relative flex h-full flex-col justify-between rounded-sm border border-white/12 bg-[#242424] p-7 transition-colors duration-300 hover:border-[#ED1C24] sm:p-8",
        className
      )}
    >
      <div className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-white/12 pb-4">
          <span className="font-display text-5xl leading-none text-[#ED1C24] transition-transform duration-300 group-hover:translate-x-1">
            {item.code}
          </span>
          <span className="font-editorial text-base italic text-[#F5F3F0]/75">
            {item.accentWord}
          </span>
        </div>

        <h3 className="font-display text-3xl leading-[1.02] tracking-[0.02em] text-white uppercase">
          {item.title}
        </h3>

        <p className="text-base leading-relaxed text-[#F5F3F0]/80">
          {item.description}
        </p>
      </div>

      <div
        className="mt-8 h-[2px] w-10 bg-white/15 transition-all duration-300 group-hover:w-full group-hover:bg-[#ED1C24]"
        aria-hidden="true"
      />
    </motion.article>
  );
}
