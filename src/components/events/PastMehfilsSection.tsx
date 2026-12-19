import Image from "next/image";
import type { PastEventPhoto } from "@/types";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/common/SectionHeader";

interface PastMehfilsSectionProps {
  photos: PastEventPhoto[];
}

export function PastMehfilsSection({ photos }: PastMehfilsSectionProps) {
  return (
    <SectionContainer
      id="past-mehfils"
      surface="charcoal"
      className="border-t border-white/12"
      aria-labelledby="past-mehfils-heading"
    >
      <SectionHeader
        eyebrow="Archive"
        title="Past Mehfils"
        description="Every gathering leaves behind a story. Explore the musical moments we've shared."
        actionHref="/gallery"
        actionLabel="View Full Gallery"
        theme="dark"
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-sm border border-white/12 bg-[#080808]"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectPosition: photo.objectPosition ?? "50% 45%" }}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </figure>
        ))}
      </div>
    </SectionContainer>
  );
}
