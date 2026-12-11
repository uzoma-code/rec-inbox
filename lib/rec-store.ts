import type { Rec } from "./types";

const STORAGE_PREFIX = "rec-inbox-recs";
const DELETED_PREFIX = "rec-inbox-deleted";

export function getStorageKey(userId: string): string {
  return `${STORAGE_PREFIX}:${userId}`;
}

export function loadUserRecs(userId: string): Rec[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(getStorageKey(userId));
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as Rec[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserRecs(userId: string, recs: Rec[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(getStorageKey(userId), JSON.stringify(recs));
}

export function getDeletedStorageKey(userId: string): string {
  return `${DELETED_PREFIX}:${userId}`;
}

export function loadDeletedRecIds(userId: string): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(getDeletedStorageKey(userId));
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDeletedRecIds(userId: string, ids: string[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(getDeletedStorageKey(userId), JSON.stringify(ids));
}
