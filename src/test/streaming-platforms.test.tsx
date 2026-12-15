import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import StreamingPlatformButton from "@/components/streaming-platform-button";
import { streamingPlatforms } from "@/lib/streaming-platforms";

describe("Never Ending Films streaming links", () => {
  it("keeps exactly the seven supplied platform destinations in order", () => {
    expect(streamingPlatforms.map(({ name, href }) => [name, href])).toEqual([
      ["YouTube", "https://youtu.be/SH9oTIL1pOQ?si=tEJpAxzgevg2K_p_"],
      ["YouTube Music", "https://music.youtube.com/watch?v=yuIul-TPU28"],
      ["Spotify", "https://open.spotify.com/album/5Ikf78oEBINfoAGouVxq8F"],
      ["JioSaavn", "https://www.jiosaavn.com/album/main-shiv-ka-shiv-mere/0a-TXlBZLz4_"],
      ["Gaana", "https://gaana.com/album/shiv-men-smaa-gyaa"],
      [
        "Apple Music",
        "https://music.apple.com/in/album/%E0%A4%B6-%E0%A4%B5-%E0%A4%AE-%E0%A4%B8%E0%A4%AE-%E0%A4%97%E0%A4%AF-single/6845758673?l=en-US",
      ],
      ["Amazon Music", "https://music.amazon.in/albums/B0HVLZBVDW"],
    ]);
  });

  it("opens each destination in a new tab with safe link attributes", () => {
    render(
      <div>
        {streamingPlatforms.map((platform) => (
          <StreamingPlatformButton key={platform.id} platform={platform} />
        ))}
      </div>,
    );

    for (const platform of streamingPlatforms) {
      const link = screen.getByRole("link", { name: platform.name });
      expect(link).toHaveAttribute("href", platform.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});