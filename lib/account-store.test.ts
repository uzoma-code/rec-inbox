import { beforeEach, describe, expect, it } from "vitest";
import { usesBrowserAccountStore } from "./auth-rules";
import { loadUserRecs, saveUserRecs } from "./rec-store";
import { listRecsForAccount } from "./recs";
import { loadUsers, saveUsers } from "./users-store";
import type { Rec } from "./types";

const sampleRec: Rec = {
  id: "rec-1",
  title: "Past Lives",
  type: "movie",
  recommender_name: "Sarah",
  status: "to_watch",
  rating: null,
  created_at: "2026-09-20T12:00:00Z",
};

describe("account store fallback", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("keeps browser accounts and recs when the shared database is absent", () => {
    expect(usesBrowserAccountStore(false)).toBe(true);

    saveUsers([
      { id: "user-1", email: "maya@example.com", password_hash: "hash" },
    ]);
    saveUserRecs("user-1", [sampleRec]);

    expect(loadUsers()).toHaveLength(1);
    expect(listRecsForAccount(loadUserRecs("user-1"))).toMatchObject([
      {
        id: "rec-1",
        title: "Past Lives",
        recommender_name: "Sarah",
        is_seed: false,
      },
    ]);
  });

  it("starts a new browser account with a blank rec list", () => {
    saveUserRecs("user-2", []);
    expect(listRecsForAccount(loadUserRecs("user-2"))).toEqual([]);
  });
});
