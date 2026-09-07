import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/**
 * Right Hand OS does not have Clerk/RBAC wired up yet (see PROJECT_BIBLE.md
 * §7-8), so there is no real session to gate a feature that can move real
 * money against. Until that lands, access to the Robinhood integration is
 * gated behind a single shared passphrase (`ROBINHOOD_ADMIN_TOKEN`) that only
 * the Owner should hold. Replace this with a proper OWNER-role check as soon
 * as Clerk auth exists — see the TODO in app/dashboard/robinhood/actions.ts.
 */
const SESSION_COOKIE = "rh_robinhood_session";
const SESSION_TTL_MS = 30 * 60 * 1000;

function getSecret(): string {
  const secret = process.env.ROBINHOOD_ADMIN_TOKEN;
  if (!secret) {
    throw new Error(
      "ROBINHOOD_ADMIN_TOKEN is not set. Set a strong passphrase in your environment before enabling the Robinhood integration.",
    );
  }
  return secret;
}

function sign(expiresAt: number): string {
  return createHmac("sha256", getSecret()).update(String(expiresAt)).digest("hex");
}

export function verifyPassphrase(candidate: string): boolean {
  const secret = getSecret();
  const a = Buffer.from(candidate);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

function buildToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  return `${expiresAt}.${sign(expiresAt)}`;
}

function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  const [expiresAtRaw, signature] = token.split(".");
  const expiresAt = Number(expiresAtRaw);
  if (!expiresAtRaw || !signature || Number.isNaN(expiresAt)) return false;
  if (Date.now() > expiresAt) return false;

  const expected = sign(expiresAt);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Call from a Server Action after verifying the passphrase to open a session. */
export async function startRobinhoodSession(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, buildToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function endRobinhoodSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Read-only check usable from Server Components and Route Handlers. */
export async function hasActiveRobinhoodSession(): Promise<boolean> {
  const store = await cookies();
  return isValidToken(store.get(SESSION_COOKIE)?.value);
}

/** Throws unless the caller has an active, unlocked session. Call this at the
 * top of every Server Action or Route Handler that touches the Robinhood
 * connection, tools, or orders. */
export async function requireRobinhoodSession(): Promise<void> {
  if (!(await hasActiveRobinhoodSession())) {
    throw new Error(
      "Robinhood integration is locked. Unlock it with the admin passphrase before connecting an account or placing trades.",
    );
  }
}
