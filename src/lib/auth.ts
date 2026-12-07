import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const DEMO_SECRET = "varahi-flowers-demo-session-key-2026";
export const SESSION_COOKIE = "vf_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  // Demo build: an optional AUTH_SECRET env var overrides the built-in demo key.
  const s = process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 32 ? process.env.AUTH_SECRET : DEMO_SECRET;
  return new TextEncoder().encode(s);
}

export type AdminSession = { sub: string; email: string; role: string };

export async function createSession(payload: AdminSession) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function verifyToken(token?: string): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { sub: String(payload.sub), email: String(payload.email), role: String(payload.role) };
  } catch {
    return null;
  }
}

export async function getSession() {
  return verifyToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Call at the top of every admin Server Action and Route Handler. Pages being hidden is not protection. */
export async function requireAdmin() {
  const s = await getSession();
  if (!s) throw new Error("UNAUTHORIZED");
  return s;
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}
