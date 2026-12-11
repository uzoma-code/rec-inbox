"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  buildFavoriteMailtoUrl,
  buildFavoriteShareMessage,
  buildFavoriteShareSubject,
} from "@/lib/share-rec";
import type { Rec } from "@/lib/types";

export function ShareFavoriteButton({ rec }: { rec: Rec }) {
  const [friendEmail, setFriendEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function handleShare() {
    setStatus(null);
    const text = buildFavoriteShareMessage(rec);
    const title = buildFavoriteShareSubject(rec);

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {
        /* user cancelled or share failed — fall through to mail */
      }
    }

    window.location.href = buildFavoriteMailtoUrl(rec, friendEmail);
  }

  async function handleCopy() {
    setStatus(null);
    try {
      await navigator.clipboard.writeText(buildFavoriteShareMessage(rec));
      setStatus("Copied — paste it in chat.");
    } catch {
      setStatus("Could not copy. Try Email instead.");
    }
  }

  return (
    <div className="space-y-2 rounded-xl border border-border/80 bg-muted/30 p-3">
      <p className="text-sm font-medium text-foreground">Tell a friend</p>
      <div className="space-y-2">
        <Label htmlFor={`friend-email-${rec.id}`} className="text-xs text-muted-foreground">
          Friend&apos;s email (optional)
        </Label>
        <Input
          id={`friend-email-${rec.id}`}
          type="email"
          placeholder="friend@email.com"
          value={friendEmail}
          onChange={(event) => setFriendEmail(event.target.value)}
          className="h-9"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => void handleShare()}>
          Email or share
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => void handleCopy()}>
          Copy message
        </Button>
      </div>
      {status ? <p className="text-xs text-muted-foreground">{status}</p> : null}
    </div>
  );
}