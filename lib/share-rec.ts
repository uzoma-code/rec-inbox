import type { Rec } from "./types";

export function buildFavoriteShareMessage(
  rec: Pick<Rec, "title" | "type">,
): string {
  const kind = rec.type === "movie" ? "movie" : "show";
  return `I gave 5 stars to "${rec.title}" (${kind}) — thought you would love it too!`;
}

export function buildFavoriteShareSubject(rec: Pick<Rec, "title">): string {
  return `You should watch ${rec.title}`;
}

export function buildFavoriteMailtoUrl(
  rec: Pick<Rec, "title" | "type">,
  friendEmail?: string,
): string {
  const to = friendEmail?.trim() ?? "";
  const subject = encodeURIComponent(buildFavoriteShareSubject(rec));
  const body = encodeURIComponent(buildFavoriteShareMessage(rec));
  return to
    ? `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`
    : `mailto:?subject=${subject}&body=${body}`;
}