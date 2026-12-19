"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import type { Event } from "@/types";
import {
  formatEventCompactDate,
  formatInr,
  getEventStatusMeta,
} from "@/lib/formatters";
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
  const compactDate = formatEventCompactDate(event.dateIso);
  const statusMeta = getEventStatusMeta(event.status, event.seatsRemaining);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#242424] transition-colors duration-300 hover:border-[#ED1C24]/70",
        className
      )}
    >
      <Link
        href={`/events/${event.slug}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
          <Image
            src={event.coverImage}
            alt={event.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#242424] via-[#080808]/25 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
                statusMeta.tone === "crimson"
                  ? "bg-[#ED1C24] text-white"
                  : statusMeta.tone === "neutral"
                    ? "bg-[#080808]/85 text-white border border-white/15 backdrop-blur-sm"
                    : "bg-black/70 text-[#A8A4A0]"
              )}
            >
              {statusMeta.label}
            </span>
          </div>

          <div className="absolute top-3.5 right-3.5 flex flex-col items-center rounded-xl border border-white/15 bg-[#080808]/90 px-3 py-1.5 text-center backdrop-blur-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ED1C24]">
              {compactDate.month}
            </span>
            <span className="font-display text-lg font-extrabold leading-none text-white">
              {compactDate.day}
            </span>
          </div>

          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/90">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F3F0]/90">
              {event.edition}
            </span>
            <span className="rounded-full bg-[#080808]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
              {event.genreLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#A8A4A0]">
              <MapPin className="h-3.5 w-3.5 text-[#ED1C24]" aria-hidden="true" />
              <span className="truncate font-mono uppercase tracking-[0.12em]">
                {event.cityLabel} · {event.venue.name}
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#ED1C24] sm:text-2xl">
                {event.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#A8A4A0]">
                {event.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {event.headlinerNames.map((name) => (
                <span
                  key={name}
                  className="rounded-md border border-white/10 bg-[#080808]/60 px-2.5 py-1 text-xs font-medium text-[#F5F3F0]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A4A0]">
                Passes From
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                {formatInr(event.startingPriceInr)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1 font-mono text-[11px] text-[#A8A4A0] sm:inline-flex">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {event.venue.capacity} cap
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080808] text-white transition-colors group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
