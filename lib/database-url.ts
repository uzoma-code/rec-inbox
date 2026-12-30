export function getDatabaseUrl(
  env: Record<string, string | undefined> = process.env,
): string | null {
  for (const value of [env.DATABASE_URL, env.POSTGRES_URL]) {
    const trimmed = value?.trim();
    if (trimmed) {
      return trimmed;
    }
  }
  return null;
}

export function hasDatabase(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(getDatabaseUrl(env));
}
