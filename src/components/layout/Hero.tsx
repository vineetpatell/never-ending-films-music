import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import neverEndingFilmsMark from "@/assets/never-ending-films-mark.asset.json";
import { BRAND_TAGLINE } from "@/lib/site-config";

/**
 * Brand hero — the first screen. h1 is the label name, the tagline carries the
 * type moment ("stay" set in red italic serif). Elements enter once on load via
 * data-enter + --enter-delay (see styles.css); the logo falls back to the local
 * favicon and finally to a typographic mark if neither loads.
 */
export function Hero() {
  const [logoSrc, setLogoSrc] = useState<string | null>(neverEndingFilmsMark.url);
  const logoRef = useRef<HTMLImageElement>(null);

  // The remote mark can 404 before React hydrates, so onError alone misses it.
  // Re-run the fallback chain whenever the src changes and it already failed.
  useEffect(() => {
    const img = logoRef.current;
    if (logoSrc && img && img.complete && img.naturalWidth === 0) {
      setLogoSrc(logoSrc === "/favicon.png" ? null : "/favicon.png");
    }
  }, [logoSrc]);

  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <p className="hero-eyebrow" data-enter style={{ "--enter-delay": "60ms" } as never}>
            <span className="hero-dot" aria-hidden="true" />
            Film · Music · Stories
          </p>

          <h1
            className="hero-title"
            id="hero-title"
            data-enter
            style={{ "--enter-delay": "140ms" } as never}
          >
            Never Ending
            <br />
            Films
          </h1>

          <p className="hero-tagline" data-enter style={{ "--enter-delay": "260ms" } as never}>
            {BRAND_TAGLINE}
          </p>

          <p className="hero-description" data-enter style={{ "--enter-delay": "360ms" } as never}>
            A home for the films and music of Never Ending Films — every release, every credit, and
            everywhere you can listen.
          </p>

          <div className="hero-actions" data-enter style={{ "--enter-delay": "460ms" } as never}>
            <a className="btn btn-primary" href="#listen">
              Listen now
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <a className="btn btn-ghost" href="#latest">
              Latest release
            </a>
          </div>
        </div>

        <div className="hero-mark" data-enter style={{ "--enter-delay": "240ms" } as never}>
          <div className="hero-mark-frame">
            {logoSrc ? (
              <img
                ref={logoRef}
                src={logoSrc}
                alt="Never Ending Films official logo"
                width={300}
                height={300}
                fetchPriority="high"
                decoding="async"
                onError={() => setLogoSrc(logoSrc === "/favicon.png" ? null : "/favicon.png")}
              />
            ) : (
              <span className="hero-mark-fallback" aria-hidden="true">
                NEF
              </span>
            )}
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#latest">
        Scroll
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
