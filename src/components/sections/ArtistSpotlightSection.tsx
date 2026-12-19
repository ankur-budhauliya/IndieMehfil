import type { Artist } from "@/types";
import { ArtistSection } from "@/components/artists/ArtistSection";

interface ArtistSpotlightSectionProps {
  artists: Artist[];
}

export function ArtistSpotlightSection({
  artists,
}: ArtistSpotlightSectionProps) {
  return <ArtistSection artists={artists} />;
}
