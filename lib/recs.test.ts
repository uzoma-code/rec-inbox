import { describe, expect, it } from "vitest";
import {
  createRec,
  excludeDeletedRecs,
  filterByStatus,
  filterFavorites,
  becauseYouLovedRecommender,
  formatRecommenderLabel,
  getExistingTitles,
  getFiveStarTitles,
  getSimilarSuggestions,
  isFavorite,
  markWatched,
  isDemoSeedRec,
  listRecsForAccount,
  mergeDeletedIds,
  mergeRecs,
  withoutDemoSeedRecs,
  setNotes,
  setRating,
  validateNotes,
  validateRecInput,
} from "./recs";
import type { Rec } from "./types";

const seedRec: Rec = {
  id: "seed-1",
  title: "Slow Horses",
  type: "show",
  recommender_name: "Jake",
  status: "to_watch",
  rating: null,
  created_at: "2026-09-20T12:00:00Z",
  is_seed: true,
};

describe("validateRecInput", () => {
  it("rejects blank title or recommender", () => {
    const result = validateRecInput({
      title: "",
      recommender_name: "",
      type: "movie",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.title).toBeTruthy();
      expect(result.errors.recommender_name).toBeTruthy();
    }
  });

  it("accepts valid input", () => {
    const result = validateRecInput({
      title: "Past Lives",
      recommender_name: "Sarah",
      type: "movie",
    });
    expect(result).toEqual({
      ok: true,
      value: {
        title: "Past Lives",
        recommender_name: "Sarah",
        type: "movie",
      },
    });
  });
});

describe("listRecsForAccount", () => {
  it("shows only the signed-in user's recs, not seed samples", () => {
    const userRec = createRec({
      id: "user-1",
      title: "My Pick",
      recommender_name: "Sam",
      type: "movie",
    });
    const listed = listRecsForAccount([userRec]);
    expect(listed).toHaveLength(1);
    expect(listed[0]?.title).toBe("My Pick");
    expect(listRecsForAccount([])).toEqual([]);
    expect(listRecsForAccount([], [seedRec.id])).toEqual([]);
    expect(listRecsForAccount([seedRec])).toEqual([]);
    expect(isDemoSeedRec(seedRec)).toBe(true);
    expect(withoutDemoSeedRecs([seedRec, userRec])).toEqual([userRec]);
  });
});

describe("excludeDeletedRecs", () => {
  it("hides removed seed and user ids", () => {
    const merged = [seedRec, { ...seedRec, id: "seed-2" }];
    expect(excludeDeletedRecs(merged, ["seed-1"])).toHaveLength(1);
    expect(excludeDeletedRecs(merged, ["seed-1"])[0]?.id).toBe("seed-2");
  });
});

describe("mergeDeletedIds", () => {
  it("tracks hidden seed ids only", () => {
    const seedIds = new Set(["seed-1", "seed-2"]);
    expect(mergeDeletedIds([], "user-1", seedIds)).toEqual([]);
    expect(mergeDeletedIds([], "seed-1", seedIds)).toEqual(["seed-1"]);
    expect(mergeDeletedIds(["seed-1"], "seed-1", seedIds)).toEqual(["seed-1"]);
    expect(mergeDeletedIds(["seed-1"], "seed-2", seedIds)).toEqual([
      "seed-1",
      "seed-2",
    ]);
  });
});

describe("notes", () => {
  it("validates length and stores trimmed notes", () => {
    expect(validateNotes("  hello  ")).toEqual({ ok: true, value: "hello" });
    expect(validateNotes("   ")).toEqual({ ok: true, value: null });

    const tooLong = "a".repeat(1001);
    const result = validateNotes(tooLong);
    expect(result.ok).toBe(false);

    const withNotes = setNotes(seedRec, "Loved the ending.");
    expect(withNotes.notes).toBe("Loved the ending.");
    expect(setNotes(withNotes, "   ").notes).toBeNull();
  });
});

describe("mergeRecs", () => {
  it("merges seed and user recs with user overriding seed ids", () => {
    const userRec = createRec({
      id: "user-1",
      title: "New Title",
      recommender_name: "Priya",
      type: "movie",
    });
    const override = markWatched({ ...seedRec, id: "seed-1" });
    const merged = mergeRecs([seedRec], [userRec, override]);
    expect(merged).toHaveLength(2);
    expect(merged.find((rec) => rec.id === "seed-1")?.status).toBe("watched");
    expect(merged.find((rec) => rec.id === "user-1")?.title).toBe("New Title");
  });

  it("keeps a seed poster when the saved rec has none", () => {
    const seedWithPoster = {
      ...seedRec,
      poster_url: "https://image.tmdb.org/t/p/w342/poster.jpg",
    };
    const savedWithoutPoster = {
      ...seedRec,
      is_seed: false,
      poster_url: null,
    };
    const merged = mergeRecs([seedWithPoster], [savedWithoutPoster]);
    expect(merged[0]?.poster_url).toBe(seedWithPoster.poster_url);
  });

  it("keeps seed runtime when the saved rec has none", () => {
    const seedWithRuntime = { ...seedRec, runtime_minutes: 106 };
    const savedWithoutRuntime = { ...seedRec, is_seed: false, runtime_minutes: null };
    const merged = mergeRecs([seedWithRuntime], [savedWithoutRuntime]);
    expect(merged[0]?.runtime_minutes).toBe(106);
  });
});

describe("favorites", () => {
  it("only includes watched 5-star recs", () => {
    const recs: Rec[] = [
      { ...seedRec, status: "watched", rating: 5 },
      { ...seedRec, id: "seed-2", status: "watched", rating: 4 },
      { ...seedRec, id: "seed-3", status: "to_watch", rating: null },
    ];
    expect(filterFavorites(recs)).toHaveLength(1);
    expect(isFavorite(recs[0])).toBe(true);
    expect(isFavorite(recs[1])).toBe(false);
  });
});

describe("status filters", () => {
  it("filters to watch and watched lists", () => {
    const recs: Rec[] = [
      seedRec,
      { ...seedRec, id: "seed-2", status: "watched", rating: 3 },
    ];
    expect(filterByStatus(recs, "to_watch")).toHaveLength(1);
    expect(filterByStatus(recs, "watched")).toHaveLength(1);
  });
});

describe("markWatched and setRating", () => {
  it("marks watched and stores ratings", () => {
    const watched = markWatched(seedRec);
    expect(watched.status).toBe("watched");
    expect(watched.watched_at).toBeTruthy();

    const rated = setRating(watched, 5);
    expect(rated.rating).toBe(5);
    expect(rated.status).toBe("watched");
  });
});

describe("labels and title helpers", () => {
  it("formats recommender labels and because-you-loved copy", () => {
    expect(formatRecommenderLabel("Jake")).toBe("Jake recommended this");
    expect(becauseYouLovedRecommender("The Bear")).toBe("Because you loved The Bear");
  });

  it("collects existing and five-star titles", () => {
    const recs: Rec[] = [
      { ...seedRec, title: "The Bear", status: "watched", rating: 5 },
      { ...seedRec, id: "seed-2", title: "Past Lives", status: "to_watch", rating: null },
    ];
    expect(getExistingTitles(recs).has("past lives")).toBe(true);
    expect(getFiveStarTitles(recs)).toEqual(["The Bear"]);
  });
});

describe("getSimilarSuggestions", () => {
  it("only uses 5-star titles and hides existing titles", () => {
    const recs: Rec[] = [
      {
        ...seedRec,
        id: "fav-1",
        title: "The Bear",
        status: "watched",
        rating: 5,
      },
      {
        ...seedRec,
        id: "fav-2",
        title: "Succession",
        status: "watched",
        rating: 4,
      },
      {
        ...seedRec,
        id: "queue-1",
        title: "The Menu",
        status: "to_watch",
        rating: null,
      },
    ];

    const groups = getSimilarSuggestions(recs, [
      { source_title: "The Bear", title: "The Menu", type: "movie" },
      { source_title: "The Bear", title: "Industry", type: "show" },
      { source_title: "Succession", title: "Billions", type: "show" },
    ]);

    expect(groups).toHaveLength(1);
    expect(groups[0].sourceTitle).toBe("The Bear");
    expect(groups[0].suggestions.map((item) => item.title)).toEqual(["Industry"]);
  });
});
