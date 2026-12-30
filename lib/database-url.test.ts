import { describe, expect, it } from "vitest";
import { getDatabaseUrl, hasDatabase } from "./database-url";

describe("database-url", () => {
  it("returns null when neither database URL is set", () => {
    expect(getDatabaseUrl({})).toBeNull();
    expect(hasDatabase({})).toBe(false);
  });

  it("prefers DATABASE_URL over POSTGRES_URL", () => {
    expect(
      getDatabaseUrl({
        DATABASE_URL: "postgres://primary",
        POSTGRES_URL: "postgres://fallback",
      }),
    ).toBe("postgres://primary");
    expect(
      hasDatabase({
        DATABASE_URL: "postgres://primary",
      }),
    ).toBe(true);
  });

  it("uses POSTGRES_URL when DATABASE_URL is missing", () => {
    expect(getDatabaseUrl({ POSTGRES_URL: "postgres://fallback" })).toBe(
      "postgres://fallback",
    );
    expect(hasDatabase({ POSTGRES_URL: "postgres://fallback" })).toBe(true);
  });

  it("treats blank URLs as missing", () => {
    expect(getDatabaseUrl({ DATABASE_URL: "   ", POSTGRES_URL: "" })).toBeNull();
    expect(hasDatabase({ DATABASE_URL: "  " })).toBe(false);
  });
});
