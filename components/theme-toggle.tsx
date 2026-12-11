"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  nextColorTheme,
  parseColorTheme,
  THEME_STORAGE_KEY,
  type ColorTheme,
} from "@/lib/theme";

function readTheme(): ColorTheme {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: ColorTheme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ColorTheme>("light");

  useEffect(() => {
    const stored = parseColorTheme(localStorage.getItem(THEME_STORAGE_KEY));
    applyTheme(stored);
    setTheme(stored);
  }, []);

  function toggle() {
    const next = nextColorTheme(readTheme());
    applyTheme(next);
    setTheme(next);
  }

  return (
    <Button variant="outline" size="sm" onClick={toggle} aria-pressed={theme === "dark"}>
      {theme === "dark" ? "Light" : "Dark"}
    </Button>
  );
}
