import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { CityChapter, ManifestoPillar } from "@/data/editorial.mock";
import { SectionHeader } from "@/components/common/SectionHeader";
import {
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/common/MotionReveal";

interface ManifestoLightSectionProps {
  pillars: ManifestoPillar[];
  chapters: CityChapter[];
}

export function ManifestoLightSection({
  pillars,
  chapters,
}: ManifestoLightSectionProps) {
  return (
    <section className="bg-[#F5F3F0] py-20 text-[#080808] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeader
            eyebrow="The Mehfil Ethos"
            title="A Return to Sacred Listening"
            description="We strip away VIP velvet ropes, sponsor banners, and distracted crowds so music returns to eye-level intimacy."
            actionHref="/about"
            actionLabel="Read Our Story"
            theme="light"
          />
        </MotionReveal>

        <MotionStagger className="mt-14 grid gap-8 border-t border-[#080808]/15 pt-12 md:grid-cols-3">
          {pillars.map((pillar) => (
            <MotionStaggerItem
              key={pillar.number}
              className="flex flex-col justify-between space-y-4 border-l border-[#080808]/15 pl-6"
            >
              <div className="space-y-3">
                <span className="font-mono text-sm font-bold tracking-[0.2em] text-[#ED1C24]">
                  {pillar.number}
                </span>
                <h3 className="font-display text-2xl font-extrabold leading-tight text-[#080808]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#080808]/75 sm:text-base">
                  {pillar.description}
                </p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>

        <div className="mt-20 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#080808]/70">
              Active City Chapters
            </h3>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#ED1C24]">
              Select a Chapter
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {chapters.map((chapter) => (
              <Link
                key={chapter.code}
                href={`/events?city=${chapter.code}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#080808]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED1C24] hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ED1C24]">
                      {chapter.roomsCount} Rooms
                    </span>
                    <h4 className="mt-1 font-display text-2xl font-extrabold text-[#080808]">
                      {chapter.city}
                    </h4>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3F0] text-[#080808] transition-colors group-hover:bg-[#ED1C24] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 space-y-2 border-t border-[#080808]/10 pt-4">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#080808]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#ED1C24]"
                      aria-hidden="true"
                    />
                    {chapter.signatureRoom}
                  </p>
                  <p className="text-xs leading-relaxed text-[#080808]/70">
                    {chapter.vibe}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
