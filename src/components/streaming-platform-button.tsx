import { ArrowUpRight } from "lucide-react";

import type { StreamingPlatform } from "@/lib/streaming-platforms";

type StreamingPlatformButtonProps = {
  platform: StreamingPlatform;
};

/**
 * Single platform link. Shares the .platform-link style system with
 * StreamingPlatformButtons; the accessible name stays exactly the platform
 * name (asserted by src/test/streaming-platforms.test.tsx).
 */
export default function StreamingPlatformButton({
  platform,
}: StreamingPlatformButtonProps) {
  const Icon = platform.icon;

  return (
    <a
      className="platform-link"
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
}
