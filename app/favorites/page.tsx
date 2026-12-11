"use client";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { RecCard } from "@/components/rec-card";
import { useRecs } from "@/components/recs-provider";
import { filterFavorites } from "@/lib/recs";

export default function FavoritesPage() {
  const { recs, ready } = useRecs();
  const favorites = filterFavorites(recs);

  return (
    <div className="space-y-10">
      <PageHeader
        title="Your Favorites"
        description="Only titles you rated 5 stars."
      />

      {!ready ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : favorites.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          description="Rate a watched title 5 stars and it lands here."
          actionLabel="Go to Watched"
          actionHref="/watched"
        />
      ) : (
        <div className="grid gap-4">
          {favorites.map((rec) => (
            <RecCard key={rec.id} rec={rec} showShareFavorite />
          ))}
        </div>
      )}
    </div>
  );
}
