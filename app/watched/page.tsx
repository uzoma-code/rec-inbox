"use client";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { RecCard } from "@/components/rec-card";
import { useRecs } from "@/components/recs-provider";
import { filterByStatus } from "@/lib/recs";

export default function WatchedPage() {
  const { recs, ready, rateRec, updateRecNotes } = useRecs();
  const watched = filterByStatus(recs, "watched");

  return (
    <div className="space-y-10">
      <PageHeader
        title="Watched"
        description="Finished. Rate it. 5 stars go to Favorites."
      />

      {!ready ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : watched.length === 0 ? (
        <EmptyState
          title="Nothing watched yet"
          description="Mark a title watched from your To watch list."
          actionLabel="Go to To watch"
          actionHref="/"
        />
      ) : (
        <div className="grid gap-4">
          {watched.map((rec, index) => (
            <RecCard
              key={rec.id}
              rec={rec}
              showRating
              showNotes
              showShareFavorite
              runtimeStyle={index === 0 ? "full" : "short"}
              onRate={(id, rating) => void rateRec(id, rating)}
              onNotesSave={updateRecNotes}
            />
          ))}
        </div>
      )}
    </div>
  );
}
