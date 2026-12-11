"use client";

import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MAX_REC_NOTES_LENGTH, validateNotes } from "@/lib/recs";

export function RecNotesField({
  recId,
  initialNotes,
  onSave,
}: {
  recId: string;
  initialNotes: string | null | undefined;
  onSave: (id: string, notes: string) => Promise<void>;
}) {
  const [value, setValue] = useState(initialNotes ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValue(initialNotes ?? "");
  }, [initialNotes, recId]);

  async function commit(next: string) {
    const result = validateNotes(next);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError(null);
    if ((result.value ?? "") === (initialNotes ?? "")) {
      return;
    }

    setSaving(true);
    try {
      await onSave(recId, next);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={`notes-${recId}`} className="text-sm text-foreground">
        Your notes
      </Label>
      <Textarea
        id={`notes-${recId}`}
        placeholder="What you thought, who to rec it to next…"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={() => void commit(value)}
        rows={3}
        className="resize-y"
      />
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {saving
            ? "Saving…"
            : error
              ? error
              : "Saves when you leave the field."}
        </span>
        <span>
          {value.trim().length}/{MAX_REC_NOTES_LENGTH}
        </span>
      </div>
    </div>
  );
}