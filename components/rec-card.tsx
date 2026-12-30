"use client";

import Link from "next/link";
import { Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PosterImage } from "@/components/poster-image";
import { formatRecMeta } from "@/lib/format-time";
import { formatRecommenderLabel } from "@/lib/recs";
import { formatRuntimeBlurb } from "@/lib/runtime";
import type { Rec } from "@/lib/types";
import { useRecs } from "./recs-provider";
import { WatchOnLinks } from "./watch-on-links";
import { RecNotesField } from "./rec-notes-field";
import { ShareFavoriteButton } from "./share-favorite-button";
import { StarRating } from "./star-rating";

export function RecCard({
  rec,
  showMarkWatched = false,
  showRating = false,
  showRemove = false,
  showShareFavorite = false,
  showNotes = false,
  runtimeStyle = "short",
  onMarkWatched,
  onRate,
  onRemove,
  onNotesSave,
}: {
  rec: Rec;
  showMarkWatched?: boolean;
  showRating?: boolean;
  showRemove?: boolean;
  showShareFavorite?: boolean;
  showNotes?: boolean;
  runtimeStyle?: "full" | "short";
  onMarkWatched?: (id: string) => void;
  onRate?: (id: string, rating: 1 | 2 | 3 | 4 | 5) => void;
  onRemove?: (id: string) => void;
  onNotesSave?: (id: string, notes: string) => Promise<void>;
}) {
  const { refreshProviders } = useRecs();
  const providers = rec.watch_providers ?? [];
  const runtimeBlurb = formatRuntimeBlurb(
    rec.runtime_minutes,
    rec.type,
    runtimeStyle,
  );
  const [lookingUp, setLookingUp] = useState(false);
  const lookupAttempted = useRef(false);

  useEffect(() => {
    if (
      lookupAttempted.current ||
      (rec.poster_url && rec.runtime_minutes)
    ) {
      return;
    }

    lookupAttempted.current = true;
    setLookingUp(true);
    void refreshProviders(rec.id).finally(() => setLookingUp(false));
  }, [rec.id, rec.poster_url, rec.runtime_minutes, providers.length, refreshProviders]);

  useEffect(() => {
    if (providers.length > 0 && rec.poster_url && rec.runtime_minutes) {
      lookupAttempted.current = false;
    }
  }, [providers.length, rec.poster_url, rec.runtime_minutes]);

  return (
    <Card className="overflow-hidden rounded-2xl border-border/80 transition-colors hover:border-primary/25">
      <div className="flex gap-4 p-4">
        <PosterImage src={rec.poster_url} title={rec.title} />
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <Link
                href={`/recs/${rec.id}`}
                className="font-heading block truncate text-lg font-semibold tracking-tight text-foreground hover:text-primary"
              >
                {rec.title}
              </Link>
              {runtimeBlurb ? (
                <p className="flex items-start gap-1.5 text-sm text-muted-foreground">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>
                    {runtimeBlurb.before}
                    <strong className="font-bold text-foreground">
                      {runtimeBlurb.length}
                    </strong>
                    {runtimeBlurb.after}
                  </span>
                </p>
              ) : null}
              <p className="text-sm text-muted-foreground">
                {rec.status === "to_watch"
                  ? formatRecMeta(rec.recommender_name, rec.created_at)
                  : formatRecommenderLabel(rec.recommender_name)}
              </p>
            </div>
            <Badge variant="secondary">{rec.type === "movie" ? "Movie" : "Show"}</Badge>
          </div>
          {lookingUp && !rec.poster_url ? (
            <p className="text-sm text-muted-foreground">
              Looking up poster and where to watch…
            </p>
          ) : (
            <WatchOnLinks title={rec.title} providers={providers} />
          )}
          {showRating && onRate ? (
            <StarRating
              value={rec.rating}
              onChange={(rating) => onRate(rec.id, rating)}
            />
          ) : null}
          {rec.rating === 5 ? (
            <p className="text-sm font-medium text-foreground">5★ favorite</p>
          ) : null}
          {showShareFavorite && rec.rating === 5 ? <ShareFavoriteButton rec={rec} /> : null}
          {showNotes && onNotesSave ? (
            <RecNotesField
              recId={rec.id}
              initialNotes={rec.notes}
              onSave={onNotesSave}
            />
          ) : null}
          <div className="flex flex-wrap gap-2">
            {showMarkWatched && onMarkWatched ? (
              <Button onClick={() => onMarkWatched(rec.id)}>Mark watched</Button>
            ) : null}
            {showRemove && onRemove ? (
              <Button
                type="button"
                variant="outline"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => {
                  if (
                    window.confirm(
                      `Remove "${rec.title}" from your list? This cannot be undone.`,
                    )
                  ) {
                    onRemove(rec.id);
                  }
                }}
              >
                Remove from list
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  );
}
