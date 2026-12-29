import { Link } from "@tanstack/react-router";

import { streamingPlatforms } from "@/lib/streaming-platforms";

/**
 * Footer: brand, tagline, and a "Listen" column of the real streaming
 * destinations (single source of truth: src/lib/streaming-platforms.ts —
 * no social URLs are invented). One licence/credit line at the bottom.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer" id="listen">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="Never Ending Films — home">
              <img
                className="brand-logo"
                src="/logo.png"
                alt=""
                width={66}
                height={44}
                decoding="async"
              />
              <span className="brand-word">
                Never Ending <em>Films</em>
              </span>
            </Link>
            <p className="footer-tagline">
              Stories that <em>stay</em>. Films that inspire.
            </p>
          </div>

          <nav aria-labelledby="footer-listen-title">
            <h2 className="footer-col-title" id="footer-listen-title">
              Listen
            </h2>
            <ul className="footer-listen">
              {streamingPlatforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <li key={platform.id}>
                    <a href={platform.href} target="_blank" rel="noopener noreferrer">
                      <Icon aria-hidden="true" />
                      {platform.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Never Ending Films</p>
          <p>Film · Music · Stories</p>
        </div>
      </div>
    </footer>
  );
}
