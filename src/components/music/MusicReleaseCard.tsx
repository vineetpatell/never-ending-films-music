import type { MusicRelease } from "@/lib/music-releases";
import type { StreamingPlatformConfig } from "@/lib/streaming-platforms";
import { ReleaseArtwork } from "./ReleaseArtwork";
import { ReleaseCredits } from "./ReleaseCredits";
import { StreamingPlatformButtons } from "./StreamingPlatformButtons";

type MusicReleaseCardProps = {
  release: MusicRelease;
  platforms?: StreamingPlatformConfig[];
  className?: string;
};

/**
 * One release card family with two emphases:
 *  - featured (release.featured): red-tinted panel, "Latest release" badge,
 *    larger type — used for the hero release.
 *  - standard: quieter panel for the archive.
 * All release facts come from the release object; nothing is invented here.
 */
export function MusicReleaseCard({ release, platforms, className }: MusicReleaseCardProps) {
  const featured = release.featured;
  const configuredCount = (platforms ?? []).filter((p) => p.href.trim().length > 0).length;

  return (
    <article
      className={`release-card${featured ? " release-card--featured" : ""} ${className ?? ""}`}
      aria-labelledby={`release-${release.id}`}
    >
      {featured && (
        <p className="release-badge">
          <span className="release-badge-dot" aria-hidden="true" />
          Latest release
        </p>
      )}

      <div className="release-art-column">
        <ReleaseArtwork
          src={release.artwork}
          alt={`Cover artwork for ${release.title}`}
          title={release.title}
          artist={release.credits[0]?.names.join(", ") ?? "Never Ending Films"}
          width={340}
          height={340}
        />
      </div>

      <div className="release-copy">
        <div className="release-meta">
          <span className="release-chip release-chip--live">{release.releaseDate}</span>
          <span className="release-chip">{release.subtitle}</span>
        </div>

        <h3 className="release-title" id={`release-${release.id}`}>
          {release.title}
        </h3>
        <p className="release-label">{release.label}</p>

        <div className="release-divider" aria-hidden="true" />

        <div className="release-block-head">
          <h4>Where to listen</h4>
          <span>
            {configuredCount > 0
              ? `${configuredCount} platform${configuredCount === 1 ? "" : "s"} live`
              : "Links coming soon"}
          </span>
        </div>
        <StreamingPlatformButtons platforms={platforms ?? []} size="wide" />

        <div className="release-divider" aria-hidden="true" />

        <div className="release-block-head">
          <h4>Credits</h4>
          <span>{release.releaseDate}</span>
        </div>
        <ReleaseCredits credits={release.credits} />
      </div>
    </article>
  );
}
