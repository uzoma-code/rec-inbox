import { describe, expect, it } from "vitest";
import {
  normalizeEmail,
  usesBrowserAccountStore,
  usesSharedAccountStore,
  validateAuthCredentials,
  validateSignUpPassword,
} from "./auth-rules";

describe("auth-rules", () => {
  it("normalizes email", () => {
    expect(normalizeEmail("  Maya@Example.com ")).toBe("maya@example.com");
  });

  it("rejects blank email or password", () => {
    expect(validateAuthCredentials("", "secret1")).toEqual({
      ok: false,
      error: "Email and password are required.",
    });
    expect(validateAuthCredentials("maya@example.com", "")).toEqual({
      ok: false,
      error: "Email and password are required.",
    });
  });

  it("accepts a complete email and password", () => {
    expect(validateAuthCredentials(" Maya@Example.com ", "secret1")).toEqual({
      ok: true,
      email: "maya@example.com",
    });
  });

  it("rejects a short sign-up password", () => {
    expect(validateSignUpPassword("123")).toEqual({
      ok: false,
      error: "Password must be at least 6 characters.",
    });
    expect(validateSignUpPassword("secret1")).toEqual({ ok: true });
  });

  it("uses the browser store only when the shared database is absent", () => {
    expect(usesBrowserAccountStore(false)).toBe(true);
    expect(usesSharedAccountStore(false)).toBe(false);
    expect(usesBrowserAccountStore(true)).toBe(false);
    expect(usesSharedAccountStore(true)).toBe(true);
  });
});
