export type WatchProviderLink = {
  name: string;
  href: string;
};

const PROVIDER_HOMES: Record<string, (title: string) => string> = {
  netflix: (title) =>
    `https://www.netflix.com/search?q=${encodeURIComponent(title)}`,
  hulu: (title) => `https://www.hulu.com/search?q=${encodeURIComponent(title)}`,
  max: (title) => `https://www.max.com/search?q=${encodeURIComponent(title)}`,
  prime: (title) =>
    `https://www.amazon.com/s?k=${encodeURIComponent(title)}&i=instant-video`,
  apple: (title) =>
    `https://tv.apple.com/search?term=${encodeURIComponent(title)}`,
  disney: (title) =>
    `https://www.disneyplus.com/search?q=${encodeURIComponent(title)}`,
  peacock: (title) =>
    `https://www.peacocktv.com/search?q=${encodeURIComponent(title)}`,
  paramount: (title) =>
    `https://www.paramountplus.com/search/?q=${encodeURIComponent(title)}`,
  youtube: (title) =>
    `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`,
  tubi: (title) =>
    `https://tubitv.com/search/${encodeURIComponent(title)}`,
  crunchyroll: (title) =>
    `https://www.crunchyroll.com/search?q=${encodeURIComponent(title)}`,
  mubi: (title) =>
    `https://mubi.com/en/search/films?query=${encodeURIComponent(title)}`,
  starz: (title) =>
    `https://www.starz.com/us/en/search?q=${encodeURIComponent(title)}`,
  amc: (title) =>
    `https://www.amcplus.com/search?q=${encodeURIComponent(title)}`,
};

const PROVIDER_ALIASES: Record<string, keyof typeof PROVIDER_HOMES> = {
  netflix: "netflix",
  "netflix standard with ads": "netflix",
  "netflix basic with ads": "netflix",
  hulu: "hulu",
  "disney+": "disney",
  "disney plus": "disney",
  max: "max",
  "hbo max": "max",
  "prime video": "prime",
  "amazon prime video": "prime",
  "amazon video": "prime",
  "apple tv": "apple",
  "apple tv+": "apple",
  "apple tv plus": "apple",
  peacock: "peacock",
  "peacock premium": "peacock",
  "paramount+": "paramount",
  "paramount plus": "paramount",
  youtube: "youtube",
  "youtube tv": "youtube",
  tubi: "tubi",
  crunchyroll: "crunchyroll",
  mubi: "mubi",
  starz: "starz",
  "amc+": "amc",
  amc: "amc",
};

function normalizeProviderName(name: string): string {
  return name.trim().toLowerCase();
}

export function watchUrlForProvider(providerName: string, title: string): string {
  const queryTitle = title.trim() || providerName;
  const key = PROVIDER_ALIASES[normalizeProviderName(providerName)];
  if (key) {
    return PROVIDER_HOMES[key](queryTitle);
  }

  return `https://www.google.com/search?q=${encodeURIComponent(
    `${queryTitle} watch on ${providerName.trim()}`,
  )}`;
}

export function watchLinksForProviders(
  providers: readonly string[],
  title: string,
): WatchProviderLink[] {
  return providers
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name) => ({
      name,
      href: watchUrlForProvider(name, title),
    }));
}
