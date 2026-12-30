import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { readAuthSecret } from "./auth-secret";
import type { SessionUser } from "./types";

const COOKIE_NAME = "rec-inbox-session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

function getSecret(): Uint8Array | null {
  const secret = readAuthSecret();
  if (!secret) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(
  user: SessionUser,
): Promise<string | null> {
  const secret = getSecret();
  if (!secret) {
    return null;
  }

  return new SignJWT({ id: user.id, email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secret);
}

export async function setSessionCookie(user: SessionUser): Promise<boolean> {
  const token = await createSessionToken(user);
  if (!token) {
    return false;
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
  return true;
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const secret = getSecret();
  if (!secret) {
    return null;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.id !== "string" || typeof payload.email !== "string") {
      return null;
    }
    return { id: payload.id, email: payload.email };
  } catch {
    return null;
  }
}
