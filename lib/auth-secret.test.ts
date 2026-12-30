import { describe, expect, it } from "vitest";
import { hasAuthSecret, readAuthSecret } from "./auth-secret";

describe("auth-secret", () => {
  it("reads AUTH_SECRET from env", () => {
    expect(readAuthSecret({ AUTH_SECRET: "shared-session-secret" })).toBe(
      "shared-session-secret",
    );
    expect(hasAuthSecret({ AUTH_SECRET: "shared-session-secret" })).toBe(true);
  });

  it("returns null when AUTH_SECRET is missing or blank", () => {
    expect(readAuthSecret({})).toBeNull();
    expect(readAuthSecret({ AUTH_SECRET: "   " })).toBeNull();
    expect(hasAuthSecret({})).toBe(false);
  });
});
