import { describe, expect, it } from "vitest";
import { watchLinksForProviders, watchUrlForProvider } from "./watch-links";

describe("watchUrlForProvider", () => {
  it("opens the service search for known providers", () => {
    expect(watchUrlForProvider("Netflix", "Past Lives")).toContain(
      "netflix.com/search",
    );
    expect(watchUrlForProvider("Netflix", "Past Lives")).toContain(
      encodeURIComponent("Past Lives"),
    );
    expect(watchUrlForProvider("Apple TV+", "Slow Horses")).toContain(
      "tv.apple.com/search",
    );
    expect(watchUrlForProvider("Max", "Succession")).toContain("max.com/search");
    expect(watchUrlForProvider("Prime Video", "The Bear")).toContain(
      "amazon.com",
    );
    expect(watchUrlForProvider("Hulu", "The Bear")).toContain("hulu.com/search");
  });

  it("falls back to a search for unknown services", () => {
    const href = watchUrlForProvider("Mystery Stream", "Past Lives");
    expect(href).toContain("google.com/search");
    expect(href).toContain(encodeURIComponent("Past Lives"));
    expect(href).toContain(encodeURIComponent("Mystery Stream"));
  });
});

describe("watchLinksForProviders", () => {
  it("maps each named service to a link", () => {
    const links = watchLinksForProviders(["Netflix", "Hulu"], "Past Lives");
    expect(links).toHaveLength(2);
    expect(links[0]).toEqual({
      name: "Netflix",
      href: watchUrlForProvider("Netflix", "Past Lives"),
    });
  });

  it("skips blank names", () => {
    expect(watchLinksForProviders(["  ", "Max"], "Dune")).toEqual([
      { name: "Max", href: watchUrlForProvider("Max", "Dune") },
    ]);
    expect(watchLinksForProviders([], "Dune")).toEqual([]);
  });
});
