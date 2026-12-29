import { createFileRoute } from "@tanstack/react-router";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/layout/Hero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MusicReleaseCard } from "@/components/music/MusicReleaseCard";
import {
  mainShivKaShivMereRelease,
  nayaSaalNayaBawaalRelease,
} from "@/lib/music-releases";
import {
  mainShivStreamingPlatforms,
  nayaSaalNayaBawaalStreamingPlatforms,
} from "@/lib/streaming-platforms";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Never Ending Films — Stories that stay" },
      {
        name: "description",
        content:
          "Discover the latest music release from Never Ending Films and listen on your favourite platform.",
      },
      { property: "og:title", content: "Never Ending Films — Stories that stay" },
      {
        property: "og:description",
        content:
          "Discover the latest music release from Never Ending Films and listen on your favourite platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function SectionHead({
  eyebrow,
  title,
  index,
  id,
}: {
  eyebrow: string;
  title: string;
  index: string;
  id?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
    </div>
  );
}

function Index() {
  return (
    <div className="nef-page dark">
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="content">
        <Hero />

        <section className="section wrap" id="latest" aria-labelledby="latest-heading">
          <SectionHead
            eyebrow="The latest release"
            title="Listen Everywhere"
            index="01 / MUSIC"
            id="latest-heading"
          />
          <MusicReleaseCard
            release={nayaSaalNayaBawaalRelease}
            platforms={nayaSaalNayaBawaalStreamingPlatforms}
          />
        </section>

        <section className="section wrap" id="previous" aria-labelledby="previous-heading">
          <SectionHead
            eyebrow="From the archive"
            title="Previous Releases"
            index="02 / MUSIC"
            id="previous-heading"
          />
          <MusicReleaseCard
            release={mainShivKaShivMereRelease}
            platforms={mainShivStreamingPlatforms}
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
