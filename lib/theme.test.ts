import { describe, expect, it } from "vitest";
import { nextColorTheme, parseColorTheme } from "./theme";

describe("parseColorTheme", () => {
  it("keeps dark and treats anything else as light", () => {
    expect(parseColorTheme("dark")).toBe("dark");
    expect(parseColorTheme("light")).toBe("light");
    expect(parseColorTheme(null)).toBe("light");
    expect(parseColorTheme("")).toBe("light");
  });
});

describe("nextColorTheme", () => {
  it("flips between light and dark", () => {
    expect(nextColorTheme("light")).toBe("dark");
    expect(nextColorTheme("dark")).toBe("light");
  });
});
