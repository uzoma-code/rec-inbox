import type { RecType } from "./types";

export function formatRuntime(
  minutes: number | null | undefined,
  type: RecType,
): string | null {
  if (minutes == null || !Number.isFinite(minutes) || minutes <= 0) {
    return null;
  }

  const whole = Math.round(minutes);
  const hours = Math.floor(whole / 60);
  const mins = whole % 60;
  const core =
    hours > 0 ? (mins > 0 ? `${hours}h ${mins}m` : `${hours}h`) : `${mins}m`;

  return type === "show" ? `${core} per episode` : core;
}

export type RuntimeBlurb = {
  before: string;
  length: string;
  after: string;
};

export function formatRuntimeBlurb(
  minutes: number | null | undefined,
  type: RecType,
  style: "full" | "short" = "short",
): RuntimeBlurb | null {
  const length = formatRuntime(minutes, type);
  if (!length) {
    return null;
  }

  const kind = type === "show" ? "show" : "movie";
  return {
    before: `This ${kind} is gonna take about `,
    length,
    after:
      style === "full"
        ? " to watch. Get your popcorn ready. Preferably Boom Chicka Pop."
        : " to watch.",
  };
}

export function runtimeMinutesFromTmdbDetails(
  type: RecType,
  details: {
    runtime?: number | null;
    episode_run_time?: number[] | null;
    last_episode_to_air?: { runtime?: number | null } | null;
  },
): number | null {
  if (type === "movie") {
    const runtime = details.runtime;
    if (typeof runtime === "number" && runtime > 0) {
      return runtime;
    }
    return null;
  }

  const episodeTimes = details.episode_run_time ?? [];
  const fromList = episodeTimes.find((value) => typeof value === "number" && value > 0);
  if (fromList) {
    return fromList;
  }

  const last = details.last_episode_to_air?.runtime;
  if (typeof last === "number" && last > 0) {
    return last;
  }

  return null;
}
