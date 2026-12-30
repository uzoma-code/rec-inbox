import type {
  Rating,
  Rec,
  RecInput,
  RecStatus,
  SimilarSuggestion,
  ValidationResult,
} from "./types";

export const MAX_REC_NOTES_LENGTH = 1000;

export function validateRecInput(input: {
  title: string;
  recommender_name: string;
  type: RecInput["type"];
}): ValidationResult {
  const title = input.title.trim();
  const recommender_name = input.recommender_name.trim();
  const errors: { title?: string; recommender_name?: string } = {};

  if (!title) {
    errors.title = "Add a title.";
  }
  if (!recommender_name) {
    errors.recommender_name = "Who told you to watch this?";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { title, recommender_name, type: input.type },
  };
}

export function isDemoSeedRec(rec: Pick<Rec, "id" | "is_seed">): boolean {
  return Boolean(rec.is_seed) || rec.id.startsWith("seed-");
}

export function withoutDemoSeedRecs(recs: Rec[]): Rec[] {
  return recs.filter((rec) => !isDemoSeedRec(rec));
}

export function listRecsForAccount(
  userRecs: Rec[],
  deletedIds: readonly string[] = [],
): Rec[] {
  const owned = withoutDemoSeedRecs(userRecs);
  return excludeDeletedRecs(mergeRecs([], owned), deletedIds);
}

export function excludeDeletedRecs(recs: Rec[], deletedIds: readonly string[]): Rec[] {
  if (deletedIds.length === 0) {
    return recs;
  }
  const hidden = new Set(deletedIds);
  return recs.filter((rec) => !hidden.has(rec.id));
}

export function mergeDeletedIds(
  current: readonly string[],
  recId: string,
  seedIds: ReadonlySet<string>,
): string[] {
  if (!seedIds.has(recId)) {
    return [...current];
  }
  return [...new Set([...current, recId])];
}

export function mergeRecs(seedRecs: Rec[], userRecs: Rec[]): Rec[] {
  const byId = new Map<string, Rec>();

  for (const rec of seedRecs) {
    byId.set(rec.id, { ...rec, is_seed: true });
  }

  for (const rec of userRecs) {
    const existing = byId.get(rec.id);
    byId.set(rec.id, {
      ...rec,
      poster_url: rec.poster_url || existing?.poster_url || null,
      runtime_minutes: rec.runtime_minutes ?? existing?.runtime_minutes ?? null,
      is_seed: false,
    });
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

export function filterByStatus(recs: Rec[], status: RecStatus): Rec[] {
  return recs.filter((rec) => rec.status === status);
}

export function filterFavorites(recs: Rec[]): Rec[] {
  return recs.filter((rec) => rec.status === "watched" && rec.rating === 5);
}

export function isFavorite(rec: Rec): boolean {
  return rec.status === "watched" && rec.rating === 5;
}

export function markWatched(rec: Rec, watchedAt = new Date().toISOString()): Rec {
  return {
    ...rec,
    status: "watched",
    watched_at: watchedAt,
  };
}

export function setRating(rec: Rec, rating: Rating): Rec {
  return {
    ...rec,
    rating,
    status: "watched",
    watched_at: rec.watched_at ?? new Date().toISOString(),
  };
}

export function createRec(input: RecInput & { id?: string; user_id?: string }): Rec {
  return {
    id: input.id ?? crypto.randomUUID(),
    title: input.title.trim(),
    type: input.type,
    recommender_name: input.recommender_name.trim(),
    status: "to_watch",
    rating: null,
    created_at: new Date().toISOString(),
    watched_at: null,
    watch_providers: [],
    poster_url: null,
    runtime_minutes: null,
    notes: null,
    user_id: input.user_id,
    is_seed: false,
  };
}

export type NotesValidationResult =
  | { ok: true; value: string | null }
  | { ok: false; error: string };

export function validateNotes(notes: string): NotesValidationResult {
  const trimmed = notes.trim();
  if (trimmed.length > MAX_REC_NOTES_LENGTH) {
    return {
      ok: false,
      error: `Keep notes under ${MAX_REC_NOTES_LENGTH} characters.`,
    };
  }
  return { ok: true, value: trimmed ? trimmed : null };
}

export function setNotes(rec: Rec, notes: string | null): Rec {
  const value =
    notes === null || notes.trim() === ""
      ? null
      : notes.trim().slice(0, MAX_REC_NOTES_LENGTH);
  return { ...rec, notes: value };
}

export function getExistingTitles(recs: Rec[]): Set<string> {
  return new Set(recs.map((rec) => rec.title.toLowerCase()));
}

export function getFiveStarTitles(recs: Rec[]): string[] {
  return filterFavorites(recs).map((rec) => rec.title);
}

export function getSimilarSuggestions(
  recs: Rec[],
  similarSeed: SimilarSuggestion[],
): { sourceTitle: string; suggestions: SimilarSuggestion[] }[] {
  const fiveStarTitles = new Set(getFiveStarTitles(recs));
  const existingTitles = getExistingTitles(recs);

  const grouped = new Map<string, SimilarSuggestion[]>();

  for (const item of similarSeed) {
    if (!fiveStarTitles.has(item.source_title)) {
      continue;
    }
    if (existingTitles.has(item.title.toLowerCase())) {
      continue;
    }

    const list = grouped.get(item.source_title) ?? [];
    list.push(item);
    grouped.set(item.source_title, list);
  }

  return Array.from(grouped.entries()).map(([sourceTitle, suggestions]) => ({
    sourceTitle,
    suggestions,
  }));
}

export function formatRecommenderLabel(name: string): string {
  return `${name} recommended this`;
}

export function becauseYouLovedRecommender(sourceTitle: string): string {
  return `Because you loved ${sourceTitle}`;
}
