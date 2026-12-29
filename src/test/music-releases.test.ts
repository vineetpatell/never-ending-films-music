import { describe, expect, it } from "vitest";

import {
  mainShivKaShivMereRelease,
  nayaSaalNayaBawaalRelease,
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
