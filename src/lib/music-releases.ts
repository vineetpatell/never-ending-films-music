// ============================================================================
// Centralized Music Release Data
// ============================================================================

export interface MusicCredit {
  role: string;
  names: string[];
}

export interface MusicRelease {
  id: string;
  title: string;
  subtitle: string;
  releaseDate: string;
  label: string;
  artwork: string;
  credits: MusicCredit[];
  featured: boolean;
}

// Existing release — Main Shiv Ka Shiv Mere
export const mainShivKaShivMereRelease: MusicRelease = {
  id: "main-shiv-ka-shiv-mere",
  title: "Main Shiv Ka Shiv Mere",
  subtitle: "Previous Release",
  releaseDate: "15 December 2026",
  label: "© Never Ending Films",
  artwork: "/shiv-mein-sama-gaya.png",
  credits: [
    { role: "Artists", names: ["Karan Patel", "Vineet Patel"] },
    { role: "Lyrics", names: ["Karan Patel"] },
    { role: "Composition", names: ["Karan Patel", "Vineet Patel"] },
    { role: "Mixing & Recording Engineer", names: ["Vineet Patel"] },
    { role: "Accordion", names: ["Vivek Patel"] },
  ],
  featured: false,
};

// New release — Naya Saal Naya Bawaal
export const nayaSaalNayaBawaalRelease: MusicRelease = {
  id: "naya-saal-naya-bawaal",
  title: "Naya Saal Naya Bawaal",
  subtitle: "New Year Party Anthem 2026",
  releaseDate: "25 December 2026",
  label: "© 2026 Never Ending Films",
  artwork: "/naya-saal-naya-bawaal.png",
  credits: [
    { role: "Artists", names: ["Karan Patel", "Vineet Patel"] },
    { role: "Lyrics", names: ["Karan Patel"] },
    { role: "Composition", names: ["Karan Patel", "Vineet Patel"] },
    { role: "Mixing & Recording Engineer", names: ["Vineet Patel"] },
    { role: "Accordion", names: ["Vivek Patel"] },
  ],
  featured: true,
};

// New release — Udja Bekhabar
export const udjaBekhabarRelease: MusicRelease = {
  id: "udja-bekhabar",
  title: "Udja Bekhabar",
  subtitle: "Previous Release",
  releaseDate: "4 March 2026",
  label: "© Never Ending Films",
  artwork: "/udja-bekhabar.jpg",
  credits: [
    { role: "SINGER", names: ["Vidya Gopal"] },
    { role: "LYRICS", names: ["Karan Patel"] },
    { role: "COMPOSER", names: ["Nimish Shah"] },
    { role: "RELEASE DATE", names: ["4 March 2026"] },
    { role: "PRESENTED BY", names: ["Never Ending Films"] },
  ],
  featured: false,
};

// Ordered collection: latest release first
export const musicReleases: MusicRelease[] = [
  nayaSaalNayaBawaalRelease,
  mainShivKaShivMereRelease,
  udjaBekhabarRelease,
];

export function getReleaseById(id: string): MusicRelease | undefined {
  return musicReleases.find((r) => r.id === id);
}
