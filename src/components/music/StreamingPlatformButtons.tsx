import { ArrowUpRight } from "lucide-react";

import type { StreamingPlatformConfig } from "@/lib/streaming-platforms";

type StreamingPlatformButtonsProps = {
  platforms: StreamingPlatformConfig[];
  className?: string;
  size?: "compact" | "wide";
};

/**
 * Streaming platform buttons sharing the single .platform-link style system
 * (styles.css) with the legacy StreamingPlatformButton. Active destinations
 * open in a new tab; platforms without a URL render a dashed "Coming soon"
 * state that is hidden from assistive tech as a link.
 */
export function StreamingPlatformButtons({
  platforms,
  className,
  size = "wide",
}: StreamingPlatformButtonsProps) {
  if (platforms.length === 0) {
    return null;
  }

  const linkClass = size === "compact" ? "platform-link platform-link--compact" : "platform-link";

  return (
    <div className={`platform-grid ${className ?? ""}`}>
      {platforms.map((platform) => {
        const Icon = platform.icon;
        const hasHref = platform.href && platform.href.trim().length > 0;

        if (!hasHref) {
          return (
            <div
              key={platform.id}
              className={linkClass}
              data-platform={platform.id}
              data-state="soon"
              aria-disabled="true"
            >
              <span className="platform-icon">
                <Icon aria-hidden="true" focusable="false" />
              </span>
              <span className="platform-name">{platform.name}</span>
              <span className="platform-soon-tag">Coming Soon</span>
            </div>
          );
        }

        return (
          <a
            key={platform.id}
            className={linkClass}
            data-platform={platform.id}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="platform-icon">
              <Icon aria-hidden="true" focusable="false" />
            </span>
            <span className="platform-name">{platform.name}</span>
            <ArrowUpRight className="platform-arrow" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
