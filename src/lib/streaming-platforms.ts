import { AudioLines, Music2, Radio } from "lucide-react";
import { SiApplemusic, SiAudiomack, SiSpotify, SiYoutube, SiYoutubemusic } from "react-icons/si";
import type { IconType } from "react-icons";

export interface StreamingPlatformConfig {
  id: string;
  name: string;
  href: string; // empty string means not configured — button is hidden
  icon: IconType;
}

// Main Shiv Ka Shiv Mere — existing release URLs (unchanged)
export const mainShivStreamingPlatforms: StreamingPlatformConfig[] = [
  {
    id: "youtube",
    name: "YouTube",
    href: "https://youtu.be/SH9oTIL1pOQ?si=tEJpAxzgevg2K_p_",
    icon: SiYoutube,
  },
  {
    id: "youtube-music",
    name: "YouTube Music",
    href: "https://music.youtube.com/watch?v=yuIul-TPU28",
    icon: SiYoutubemusic,
  },
  {
    id: "spotify",
    name: "Spotify",
    href: "https://open.spotify.com/album/5Ikf78oEBINfoAGouVxq8F",
    icon: SiSpotify,
  },
  {
    id: "jiosaavn",
    name: "JioSaavn",
    href: "https://www.jiosaavn.com/album/main-shiv-ka-shiv-mere/0a-TXlBZLz4_",
    icon: AudioLines,
  },
  {
    id: "gaana",
    name: "Gaana",
    href: "https://gaana.com/album/shiv-men-smaa-gyaa",
    icon: Music2,
  },
  {
    id: "apple-music",
    name: "Apple Music",
    href: "https://music.apple.com/in/album/%E0%A4%B6-%E0%A4%B5-%E0%A4%AE-%E0%A4%B8%E0%A4%AE-%E0%A4%97%E0%A4%AF-single/6845758673?l=en-US",
    icon: SiApplemusic,
  },
  {
    id: "amazon-music",
    name: "Amazon Music",
    href: "https://music.amazon.in/albums/B0HVLZBVDW",
    icon: Radio,
  },
];

// Naya Saal Naya Bawaal — live streaming URLs
// Platforms with an empty href render as disabled "Coming Soon" buttons
export const nayaSaalNayaBawaalStreamingPlatforms: StreamingPlatformConfig[] = [
  {
    id: "youtube",
    name: "YouTube",
    href: "https://youtu.be/AkpURjKrWtY?si=qg6_U346WK7HAquB",
    icon: SiYoutube,
  },
  {
    id: "youtube-music",
    name: "YouTube Music",
    href: "https://music.youtube.com/watch?v=r-CumCVD7lw",
    icon: SiYoutubemusic,
  },
  {
    id: "spotify",
    name: "Spotify",
    href: "https://open.spotify.com/album/2i9StygHDy5HUJ7tg9unsk",
    icon: SiSpotify,
  },
  {
    id: "jiosaavn",
    name: "JioSaavn",
    href: "https://www.jiosaavn.com/album/naya-saal-naya-bawaal/gaNSVYkG4jo_",
    icon: AudioLines,
  },
  {
    id: "gaana",
    name: "Gaana",
    href: "",
    icon: Music2,
  },
  {
    id: "apple-music",
    name: "Apple Music",
    href: "https://music.apple.com/in/album/naya-saal-naya-bawaal-single/6852087338?l=en-US",
    icon: SiApplemusic,
  },
  {
    id: "amazon-music",
    name: "Amazon Music",
    href: "",
    icon: Radio,
  },
];

// Udja Bekhabar — live streaming URLs
export const udjaBekhabarStreamingPlatforms: StreamingPlatformConfig[] = [
  {
    id: "youtube",
    name: "YouTube",
    href: "https://youtu.be/Doz6pVFb2Eo?si=wAWDUqjaGlnM7ptv",
    icon: SiYoutube,
  },
  {
    id: "youtube-music",
    name: "YouTube Music",
    href: "https://music.youtube.com/watch?v=Doz6pVFb2Eo",
    icon: SiYoutubemusic,
  },
  {
    id: "spotify",
    name: "Spotify",
    href: "https://open.spotify.com/track/4zTmYhhNPGwjL2tCt7QlHi?si=a01d04eed33c4ba4",
    icon: SiSpotify,
  },
  {
    id: "apple-music",
    name: "Apple Music",
    href: "https://music.apple.com/us/song/udja-bekhabar/1877835440",
    icon: SiApplemusic,
  },
  {
    id: "amazon-music",
    name: "Amazon Music",
    href: "https://music.amazon.in/albums/B0GP8XPG4G?ref=dm_sh_dWI3BEe6n9tNOQtVv6KQtTFy1",
    icon: Radio,
  },
  {
    id: "audiomack",
    name: "Audiomack",
    href: "https://audiomack.com/nimish-shah/song/udja-bekhabar-4076954",
    icon: SiAudiomack,
  },
];

// Centralized registry keyed by release ID
export const releaseStreamingConfigs: Record<string, StreamingPlatformConfig[]> = {
  "main-shiv-ka-shiv-mere": mainShivStreamingPlatforms,
  "naya-saal-naya-bawaal": nayaSaalNayaBawaalStreamingPlatforms,
  "udja-bekhabar": udjaBekhabarStreamingPlatforms,
};

// Backward-compatible flat export (Main Shiv Ka Shiv Mere)
export const streamingPlatforms: StreamingPlatformConfig[] = mainShivStreamingPlatforms;

export type StreamingPlatform = StreamingPlatformConfig;

// Helper: get platforms for a release, filtered to only those with configured URLs
export function getConfiguredPlatforms(releaseId: string): StreamingPlatformConfig[] {
  return (releaseStreamingConfigs[releaseId] ?? []).filter((p) => p.href && p.href.length > 0);
}

// Helper: get all platforms for a release (including unconfigured)
export function getAllPlatforms(releaseId: string): StreamingPlatformConfig[] {
  return releaseStreamingConfigs[releaseId] ?? [];
}
