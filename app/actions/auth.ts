"use server";

import bcrypt from "bcryptjs";
import { hasAuthSecret } from "@/lib/auth-secret";
import {
  normalizeEmail,
  validateAuthCredentials,
  validateSignUpPassword,
} from "@/lib/auth-rules";
import { clearSessionCookie, getSessionUser, setSessionCookie } from "@/lib/auth";
import { createUser, findUserByEmail, hasDatabase } from "@/lib/db";

export type AuthResult =
  | { ok: true; user: { id: string; email: string } }
  | { ok: false; error: string };

const SHARED_STORE_NOT_READY =
  "Shared accounts are not ready yet. Try again after the account store is connected.";

export async function signUpAction(
  email: string,
  password: string,
): Promise<AuthResult> {
  const credentials = validateAuthCredentials(email, password);
  if (!credentials.ok) {
    return credentials;
  }
  const passwordCheck = validateSignUpPassword(password);
  if (!passwordCheck.ok) {
    return passwordCheck;
  }

  if (!hasDatabase()) {
    return { ok: false, error: "Database is not configured for sign-up." };
  }
  if (!hasAuthSecret()) {
    return { ok: false, error: SHARED_STORE_NOT_READY };
  }

  try {
    const existing = await findUserByEmail(credentials.email);
    if (existing) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const id = crypto.randomUUID();
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser(id, credentials.email, passwordHash);
    if (!user) {
      return { ok: false, error: SHARED_STORE_NOT_READY };
    }

    const sessionSet = await setSessionCookie(user);
    if (!sessionSet) {
      return { ok: false, error: SHARED_STORE_NOT_READY };
    }
    return { ok: true, user };
  } catch {
    return { ok: false, error: "Could not create that account. Try again." };
  }
}

export async function signInAction(
  email: string,
  password: string,
): Promise<AuthResult> {
  const credentials = validateAuthCredentials(email, password);
  if (!credentials.ok) {
    return credentials;
  }

  if (!hasDatabase()) {
    return { ok: false, error: "Database is not configured for sign-in." };
  }
  if (!hasAuthSecret()) {
    return { ok: false, error: SHARED_STORE_NOT_READY };
  }

  try {
    const user = await findUserByEmail(credentials.email);
    if (!user) {
      return { ok: false, error: "Invalid email or password." };
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return { ok: false, error: "Invalid email or password." };
    }

    const sessionUser = { id: user.id, email: user.email };
    const sessionSet = await setSessionCookie(sessionUser);
    if (!sessionSet) {
      return { ok: false, error: SHARED_STORE_NOT_READY };
    }
    return { ok: true, user: sessionUser };
  } catch {
    return { ok: false, error: "Could not sign in. Try again." };
  }
}

export async function signInWithSessionAction(
  user: { id: string; email: string },
): Promise<AuthResult> {
  if (hasDatabase()) {
    return { ok: false, error: "Sign in with email and password." };
  }

  const sessionUser = {
    id: user.id,
    email: normalizeEmail(user.email),
  };
  await setSessionCookie(sessionUser);
  return { ok: true, user: sessionUser };
}

export async function signOutAction(): Promise<void> {
  await clearSessionCookie();
}

export async function getCurrentUserAction(): Promise<{
  id: string;
  email: string;
} | null> {
  const user = await getSessionUser();
  return user;
}
