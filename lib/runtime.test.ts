import { describe, expect, it } from "vitest";
import {
  formatRuntime,
  formatRuntimeBlurb,
  runtimeMinutesFromTmdbDetails,
} from "./runtime";

describe("formatRuntime", () => {
  it("formats movie length in hours and minutes", () => {
    expect(formatRuntime(106, "movie")).toBe("1h 46m");
    expect(formatRuntime(60, "movie")).toBe("1h");
    expect(formatRuntime(45, "movie")).toBe("45m");
  });

  it("labels show length as per episode", () => {
    expect(formatRuntime(45, "show")).toBe("45m per episode");
    expect(formatRuntime(70, "show")).toBe("1h 10m per episode");
  });

  it("returns null when length is missing", () => {
    expect(formatRuntime(null, "movie")).toBeNull();
    expect(formatRuntime(0, "show")).toBeNull();
    expect(formatRuntime(undefined, "movie")).toBeNull();
  });
});

describe("formatRuntimeBlurb", () => {
  it("uses a short line by default and the popcorn line when full", () => {
    expect(formatRuntimeBlurb(106, "movie")).toEqual({
      before: "This movie is gonna take about ",
      length: "1h 46m",
      after: " to watch.",
    });
    expect(formatRuntimeBlurb(106, "movie", "full")?.after).toBe(
      " to watch. Get your popcorn ready. Preferably Boom Chicka Pop.",
    );
    expect(formatRuntimeBlurb(45, "show")?.length).toBe("45m per episode");
    expect(formatRuntimeBlurb(null, "movie")).toBeNull();
  });
});

describe("runtimeMinutesFromTmdbDetails", () => {
  it("reads movie runtime", () => {
    expect(runtimeMinutesFromTmdbDetails("movie", { runtime: 128 })).toBe(128);
    expect(runtimeMinutesFromTmdbDetails("movie", { runtime: 0 })).toBeNull();
  });

  it("reads show episode length", () => {
    expect(
      runtimeMinutesFromTmdbDetails("show", { episode_run_time: [0, 45] }),
    ).toBe(45);
    expect(
      runtimeMinutesFromTmdbDetails("show", {
        episode_run_time: [],
        last_episode_to_air: { runtime: 52 },
      }),
    ).toBe(52);
    expect(runtimeMinutesFromTmdbDetails("show", {})).toBeNull();
  });
});
