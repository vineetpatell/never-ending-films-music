import { describe, expect, it } from "vitest";

import {
  mainShivKaShivMereRelease,
  musicReleases,
  nayaSaalNayaBawaalRelease,
  udjaBekhabarRelease,
} from "@/lib/music-releases";

describe("Main Shiv Ka Shiv Mere release details", () => {
  it("uses the official release date", () => {
    expect(mainShivKaShivMereRelease.releaseDate).toBe("15 December 2026");
  });

  it("includes all five official credits in order", () => {
    expect(mainShivKaShivMereRelease.credits).toEqual([
      { role: "Artists", names: ["Karan Patel", "Vineet Patel"] },
      { role: "Lyrics", names: ["Karan Patel"] },
      { role: "Composition", names: ["Karan Patel", "Vineet Patel"] },
      { role: "Mixing & Recording Engineer", names: ["Vineet Patel"] },
      { role: "Accordion", names: ["Vivek Patel"] },
    ]);
  });

  it("leaves Naya Saal Naya Bawaal unchanged", () => {
    expect(nayaSaalNayaBawaalRelease.releaseDate).toBe("25 December 2026");
    expect(nayaSaalNayaBawaalRelease.credits).toHaveLength(5);
  });
});

describe("Udja Bekhabar release details", () => {
  it("uses the official release details", () => {
    expect(udjaBekhabarRelease.id).toBe("udja-bekhabar");
    expect(udjaBekhabarRelease.title).toBe("Udja Bekhabar");
    expect(udjaBekhabarRelease.releaseDate).toBe("4 March 2026");
    expect(udjaBekhabarRelease.artwork).toBe("/udja-bekhabar.jpg");
    expect(udjaBekhabarRelease.featured).toBe(false);
  });

  it("includes only the requested credits in order", () => {
    expect(udjaBekhabarRelease.credits).toEqual([
      { role: "SINGER", names: ["Vidya Gopal"] },
      { role: "LYRICS", names: ["Karan Patel"] },
      { role: "COMPOSER", names: ["Nimish Shah"] },
      { role: "RELEASE DATE", names: ["4 March 2026"] },
      { role: "PRESENTED BY", names: ["Never Ending Films"] },
    ]);
  });

  it("is added after Shiv Samaa Gya without changing existing releases", () => {
    expect(musicReleases.map((r) => r.id)).toEqual([
      "naya-saal-naya-bawaal",
      "main-shiv-ka-shiv-mere",
      "udja-bekhabar",
    ]);
  });
});
