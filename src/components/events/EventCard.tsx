"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import type { Event } from "@/types";
import { cn } from "@/lib/utils";

interface EventCardProps {
  event: Event;
  priority?: boolean;
  className?: string;
}

export function EventCard({
  event,
  priority = false,
  className,
}: EventCardProps) {
  const isPast = event.status === "past";

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/12 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24]",
        className
      )}
    >
      <Link
        href={`/events/${event.slug}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
      >
        <div className="flex w-full items-center justify-center bg-[#080808] p-4">
          <Image
            src={event.posterImage}
            alt={event.posterAlt}
            width={event.posterWidth}
            height={event.posterHeight}
            priority={priority}
            sizes="(max-width: 768px) 100vw, 420px"
            className="max-h-[380px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  "px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                  isPast
                    ? "border border-white/20 bg-white/8 text-[#F5F3F0]"
                    : "bg-[#ED1C24] text-white"
                )}
              >
                {isPast ? "Event Concluded" : "Next Mehfil"}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F3F0]/80">
                {event.presentedBy}
              </span>
            </div>
            <h3 className="font-display text-2xl leading-tight tracking-[0.02em] text-white uppercase transition-colors group-hover:text-[#FF454B]">
              {event.title}
            </h3>
            <p className="text-xs font-medium text-[#F5F3F0]/80">
              Featuring {event.featuring.join(" · ")}
            </p>
          </div>

          <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#888888]">
            <p className="flex items-center gap-2 text-white">
              <Calendar className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
              <span>{event.dateLabel}</span>
              <span className="text-white/25">·</span>
              <Clock className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
              <span>{event.timeLabel}</span>
            </p>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
                <span>{event.venue.fullLabel}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
