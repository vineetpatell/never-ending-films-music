type ReleaseArtworkProps = {
  src: string;
  alt: string;
  /** Used by the sleeve fallback when no artwork file exists yet. */
  title?: string;
  artist?: string;
  width?: number;
  height?: number;
  className?: string;
};

/**
 * Square release artwork with a designed fallback: when no artwork file exists,
 * renders a typographic "sleeve" (sprocket edges, title in the display serif)
 * instead of an empty placeholder. Real images zoom gently on card hover.
 */
export function ReleaseArtwork({
  src,
  alt,
  title,
  artist = "Never Ending Films",
  width = 320,
  height = 320,
  className,
}: ReleaseArtworkProps) {
  if (src && src.trim().length > 0) {
    return (
      <div className={`sleeve ${className ?? ""}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 860px) 90vw, 340px"
          decoding="async"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`sleeve ${className ?? ""}`}
      role="img"
      aria-label={alt}
      style={{ width: "100%", maxWidth: width }}
    >
      <span className="sleeve-glow" aria-hidden="true" />
      <span className="sleeve-frame sleeve-frame--tl" aria-hidden="true" />
      <span className="sleeve-frame sleeve-frame--br" aria-hidden="true" />
      <span className="sleeve-inner">
        <span className="sleeve-kicker">Never Ending Films</span>
        {title && <span className="sleeve-title">{title}</span>}
        <span className="sleeve-rule" aria-hidden="true" />
        <span className="sleeve-artist">{artist}</span>
      </span>
    </div>
  );
}
