import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  createUser,
  deleteUserRec,
  ensureSchema,
  findUserByEmail,
  getUserRecs,
  hasDatabase,
  mapDbRec,
  upsertUserRec,
} from "./db";
import type { Rec } from "./types";

const originalDatabaseUrl = process.env.DATABASE_URL;
const originalPostgresUrl = process.env.POSTGRES_URL;

const sampleRec: Rec = {
  id: "rec-1",
  title: "Past Lives",
  type: "movie",
  recommender_name: "Sarah",
  status: "to_watch",
  rating: null,
  created_at: "2026-09-20T12:00:00Z",
};

describe("db without a shared database", () => {
  beforeEach(() => {
    delete process.env.DATABASE_URL;
    delete process.env.POSTGRES_URL;
  });

  afterEach(() => {
    if (originalDatabaseUrl === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = originalDatabaseUrl;
    }
    if (originalPostgresUrl === undefined) {
      delete process.env.POSTGRES_URL;
    } else {
      process.env.POSTGRES_URL = originalPostgresUrl;
    }
  });

  it("reports that no database is configured", () => {
    expect(hasDatabase()).toBe(false);
  });

  it("does not throw and returns empty results", async () => {
    await expect(ensureSchema()).resolves.toBeUndefined();
    await expect(findUserByEmail("maya@example.com")).resolves.toBeNull();
    await expect(createUser("user-1", "maya@example.com", "hash")).resolves.toBeNull();
    await expect(getUserRecs("user-1")).resolves.toEqual([]);
    await expect(upsertUserRec("user-1", sampleRec)).resolves.toBeUndefined();
    await expect(deleteUserRec("user-1", "rec-1")).resolves.toBeUndefined();
  });
});

describe("mapDbRec", () => {
  it("maps a stored rec onto the product fields", () => {
    expect(
      mapDbRec({
        id: "rec-1",
        user_id: "user-1",
        title: "Past Lives",
        type: "movie",
        recommender_name: "Sarah",
        status: "watched",
        rating: 5,
        created_at: "2026-09-20T12:00:00.000Z",
        watched_at: "2026-09-21T12:00:00.000Z",
        watch_providers: ["Netflix"],
        poster_url: "https://example.com/poster.jpg",
        notes: "Watch with Maya",
        runtime_minutes: 106,
      }),
    ).toEqual({
      id: "rec-1",
      title: "Past Lives",
      type: "movie",
      recommender_name: "Sarah",
      status: "watched",
      rating: 5,
      created_at: "2026-09-20T12:00:00.000Z",
      watched_at: "2026-09-21T12:00:00.000Z",
      watch_providers: ["Netflix"],
      poster_url: "https://example.com/poster.jpg",
      notes: "Watch with Maya",
      runtime_minutes: 106,
      user_id: "user-1",
      is_seed: false,
    });
  });

  it("fills empty optional fields", () => {
    expect(
      mapDbRec({
        id: "rec-2",
        title: "Slow Horses",
        type: "show",
        recommender_name: "Jake",
        status: "to_watch",
        rating: null,
        created_at: "2026-09-20T12:00:00.000Z",
        watched_at: null,
        watch_providers: null,
        poster_url: null,
        notes: null,
        runtime_minutes: null,
      }),
    ).toMatchObject({
      rating: null,
      watched_at: null,
      watch_providers: [],
      poster_url: null,
      notes: null,
      runtime_minutes: null,
      user_id: "",
    });
  });
});
