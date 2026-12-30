export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateAuthCredentials(
  email: string,
  password: string,
): { ok: true; email: string } | { ok: false; error: string } {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || !password) {
    return { ok: false, error: "Email and password are required." };
  }
  return { ok: true, email: normalizedEmail };
}

export function validateSignUpPassword(
  password: string,
): { ok: true } | { ok: false; error: string } {
  if (password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters." };
  }
  return { ok: true };
}

export function usesBrowserAccountStore(hasDatabase: boolean): boolean {
  return !hasDatabase;
}

export function usesSharedAccountStore(hasDatabase: boolean): boolean {
  return hasDatabase;
}
