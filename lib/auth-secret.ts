export function readAuthSecret(
  env: Record<string, string | undefined> = process.env,
): string | null {
  const secret = env.AUTH_SECRET?.trim();
  return secret ? secret : null;
}

export function hasAuthSecret(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(readAuthSecret(env));
}
