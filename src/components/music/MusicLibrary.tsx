import { useMemo } from "react";
import { musicReleases } from "@/lib/music-releases";
import { getAllPlatforms } from "@/lib/streaming-platforms";
import { MusicReleaseCard } from "./MusicReleaseCard";

type MusicLibraryProps = {
  className?: string;
};

/**
 * Premium music catalogue / library component.
 * Renders all releases in order (latest first) using MusicReleaseCard.
 * Each card receives the full platform list for the release; platforms
 * without a configured URL render in a disabled "Coming Soon" state.
 */
export function MusicLibrary({ className }: MusicLibraryProps) {
  const releasesWithPlatforms = useMemo(() => {
    return musicReleases.map((release) => ({
      release,
      platforms: getAllPlatforms(release.id),
    }));
  }, []);

  return (
    <section className={`relative z-10 ${className ?? ""}`}>
      <div className="space-y-8">
        {releasesWithPlatforms.map(({ release, platforms }) => (
          <MusicReleaseCard
            key={release.id}
            release={release}
            platforms={platforms}
          />
        ))}
      </div>
    </section>
  );
}