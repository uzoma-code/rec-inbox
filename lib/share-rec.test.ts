import { describe, expect, it } from "vitest";
import {
  buildFavoriteMailtoUrl,
  buildFavoriteShareMessage,
  buildFavoriteShareSubject,
} from "./share-rec";

describe("share-rec", () => {
  const rec = { title: "Past Lives", type: "movie" as const };

  it("builds share copy for a 5-star favorite", () => {
    expect(buildFavoriteShareMessage(rec)).toContain("Past Lives");
    expect(buildFavoriteShareMessage(rec)).toContain("5 stars");
    expect(buildFavoriteShareSubject(rec)).toBe("You should watch Past Lives");
  });

  it("builds a mailto link with optional friend email", () => {
    const open = buildFavoriteMailtoUrl(rec);
    expect(open.startsWith("mailto:?")).toBe(true);

    const toFriend = buildFavoriteMailtoUrl(rec, "friend@example.com");
    expect(toFriend).toContain("friend%40example.com");
    expect(decodeURIComponent(toFriend)).toContain("Past Lives");
  });
});