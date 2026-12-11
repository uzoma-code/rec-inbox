export const THEME_STORAGE_KEY = "rec-inbox-theme";

export type ColorTheme = "light" | "dark";

export function parseColorTheme(value: string | null | undefined): ColorTheme {
  return value === "dark" ? "dark" : "light";
}

export function nextColorTheme(current: ColorTheme): ColorTheme {
  return current === "dark" ? "light" : "dark";
}
