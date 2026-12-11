"use client";

import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { RecCard } from "@/components/rec-card";
import { useRecs } from "@/components/recs-provider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { filterByStatus } from "@/lib/recs";

export default function ToWatchPage() {
  const { recs, ready, markRecWatched, deleteRec } = useRecs();
  const toWatch = filterByStatus(recs, "to_watch");

  return (
    <div className="space-y-10">
      <PageHeader
        title="To watch"
        description="What friends told you to watch."
        action={
          <Link href="/add" className={cn(buttonVariants())}>
            Add rec
          </Link>
        }
      />

      {!ready ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : toWatch.length === 0 ? (
        <EmptyState
          title="No friend recs yet"
          description="Add the first one before it disappears in chat."
          actionLabel="Add rec"
          actionHref="/add"
        />
      ) : (
        <div className="grid gap-4">
          {toWatch.map((rec) => (
            <RecCard
              key={rec.id}
              rec={rec}
              showMarkWatched
              showRemove
              onMarkWatched={(id) => void markRecWatched(id)}
              onRemove={(id) => void deleteRec(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
