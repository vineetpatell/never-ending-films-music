
import { AudioLines, Music2, Radio } from "lucide-react";
import {
  SiApplemusic,
  SiSpotify,
  SiYoutube,
  SiYoutubemusic,
} from "react-icons/si";

export const streamingPlatforms = [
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
] as const;

export type StreamingPlatform = (typeof streamingPlatforms)[number];
