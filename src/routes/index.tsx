import { createFileRoute } from "@tanstack/react-router";
import { Music2 } from "lucide-react";

import StreamingPlatformButton from "@/components/streaming-platform-button";
import neverEndingFilmsMark from "@/assets/never-ending-films-mark.asset.json";
import { streamingPlatforms } from "@/lib/streaming-platforms";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Never Ending Films — Stories that stay" },
      {
        name: "description",
        content: "Discover the latest music release from Never Ending Films and listen on your favourite platform.",
      },
      { property: "og:title", content: "Never Ending Films — Stories that stay" },
      {
        property: "og:description",
        content: "Discover the latest music release from Never Ending Films and listen on your favourite platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <main className="nef-page dark">
      <div className="nef-shell">
        <header className="profile-header">
          <div className="profile-mark-frame">
            <img
              src={neverEndingFilmsMark.url}
              alt="Never Ending Films official logo"
              width={160}
              height={160}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="profile-copy">
            <p className="profile-eyebrow">
              <span className="profile-dot" aria-hidden="true" />
              <span>Film · Music · Stories</span>
            </p>
            <h1>Never Ending Films</h1>
            <p className="profile-tagline">Stories that stay. Films that inspire.</p>
            <p className="profile-description">A home for the films and music of Never Ending Films.</p>
          </div>
        </header>

        <section className="release-section" aria-labelledby="listen-heading">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">The latest release</p>
              <h2 id="listen-heading">Listen Everywhere</h2>
            </div>
            <span className="section-index" aria-hidden="true">01 / MUSIC</span>
          </div>

          <article className="release-card" aria-labelledby="release-title">
            <div className="release-art-column">
              <div className="artwork-placeholder" aria-label="Official cover artwork will be added">
                <div className="artwork-glow" aria-hidden="true" />
                <div className="artwork-placeholder-content">
                  <span className="artwork-icon"><Music2 aria-hidden="true" /></span>
                  <span className="artwork-label">Official cover artwork</span>
                  <span className="artwork-status">Awaiting artwork</span>
                </div>
                <span className="artwork-corner artwork-corner-top" aria-hidden="true" />
                <span className="artwork-corner artwork-corner-bottom" aria-hidden="true" />
              </div>
              <p className="release-type"><span aria-hidden="true" /> Music release</p>
            </div>

            <div className="release-copy">
              <p className="release-eyebrow">Never Ending Films presents</p>
              <h3 id="release-title">Main Shiv Ka Shiv Mere</h3>
              <p className="release-description">Choose a platform below to listen to the release.</p>

              <div className="listen-now-heading">
                <h4>Listen Now</h4>
                <span>7 streaming platforms</span>
              </div>
              <div className="platform-grid">
                {streamingPlatforms.map((platform) => (
                  <StreamingPlatformButton key={platform.id} platform={platform} />
                ))}
              </div>
            </div>
          </article>
        </section>

        <footer className="profile-footer">
          <span>Never Ending Films</span>
          <span className="footer-tagline">Stories that stay. Films that inspire.</span>
        </footer>
      </div>
    </main>
  );
}
