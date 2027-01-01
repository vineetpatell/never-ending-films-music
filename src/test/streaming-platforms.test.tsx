import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import StreamingPlatformButton from "@/components/streaming-platform-button";
import {
  nayaSaalNayaBawaalStreamingPlatforms,
  streamingPlatforms,
  udjaBekhabarStreamingPlatforms,
} from "@/lib/streaming-platforms";
import { StreamingPlatformButtons } from "@/components/music/StreamingPlatformButtons";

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

describe("Naya Saal Naya Bawaal streaming links", () => {
  it("keeps all seven platforms with the five official URLs and two empty", () => {
    expect(nayaSaalNayaBawaalStreamingPlatforms.map(({ name, href }) => [name, href])).toEqual([
      ["YouTube", "https://youtu.be/AkpURjKrWtY?si=qg6_U346WK7HAquB"],
      ["YouTube Music", "https://music.youtube.com/watch?v=r-CumCVD7lw"],
      ["Spotify", "https://open.spotify.com/album/2i9StygHDy5HUJ7tg9unsk"],
      ["JioSaavn", "https://www.jiosaavn.com/album/naya-saal-naya-bawaal/gaNSVYkG4jo_"],
      ["Gaana", ""],
      [
        "Apple Music",
        "https://music.apple.com/in/album/naya-saal-naya-bawaal-single/6852087338?l=en-US",
      ],
      ["Amazon Music", ""],
    ]);
  });

  it("renders five active safe links and two disabled Coming Soon buttons", () => {
    render(<StreamingPlatformButtons platforms={nayaSaalNayaBawaalStreamingPlatforms} />);

    for (const platform of nayaSaalNayaBawaalStreamingPlatforms) {
      if (platform.href) {
        const link = screen.getByRole("link", { name: platform.name });
        expect(link).toHaveAttribute("href", platform.href);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      } else {
        expect(screen.queryByRole("link", { name: platform.name })).toBeNull();
        expect(screen.getByText(platform.name)).toBeInTheDocument();
      }
    }

    expect(screen.getAllByText("Coming Soon")).toHaveLength(2);
  });
});

describe("Udja Bekhabar streaming links", () => {
  it("uses the six official platform destinations in order", () => {
    expect(udjaBekhabarStreamingPlatforms.map(({ name, href }) => [name, href])).toEqual([
      ["YouTube", "https://youtu.be/Doz6pVFb2Eo?si=wAWDUqjaGlnM7ptv"],
      ["YouTube Music", "https://music.youtube.com/watch?v=Doz6pVFb2Eo"],
      ["Spotify", "https://open.spotify.com/track/4zTmYhhNPGwjL2tCt7QlHi?si=a01d04eed33c4ba4"],
      ["Apple Music", "https://music.apple.com/us/song/udja-bekhabar/1877835440"],
      [
        "Amazon Music",
        "https://music.amazon.in/albums/B0GP8XPG4G?ref=dm_sh_dWI3BEe6n9tNOQtVv6KQtTFy1",
      ],
      ["Audiomack", "https://audiomack.com/nimish-shah/song/udja-bekhabar-4076954"],
    ]);
  });

  it("renders all six as active safe links with no Coming Soon state", () => {
    render(<StreamingPlatformButtons platforms={udjaBekhabarStreamingPlatforms} />);

    for (const platform of udjaBekhabarStreamingPlatforms) {
      const link = screen.getByRole("link", { name: platform.name });
      expect(link).toHaveAttribute("href", platform.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }

    expect(screen.queryByText("Coming Soon")).toBeNull();
  });
});
