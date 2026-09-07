import { cookies } from "next/headers";

import { decryptToken, encryptToken } from "@/lib/crypto/token-cipher";
import type { PendingAuthorization } from "@/lib/services/robinhood-oauth.service";

/**
 * Carries PKCE + OAuth client state from `connect` to `callback` across the
 * user's round trip to Robinhood. There's no server-side session store for
 * this yet, so it's stashed in a short-lived, encrypted, httpOnly cookie
 * instead — the values include a client_secret when one is configured, so
 * they must not be stored in plaintext.
 */
const FLOW_COOKIE = "rh_oauth_flow";
const FLOW_TTL_SECONDS = 10 * 60;

export async function saveOAuthFlowState(
  pending: PendingAuthorization,
): Promise<void> {
  const store = await cookies();
  const payload = JSON.stringify({
    state: pending.state,
    codeVerifier: pending.codeVerifier,
    authorizationServerUrl: pending.authorizationServerUrl,
    clientInformation: pending.clientInformation,
  });

  store.set(FLOW_COOKIE, encryptToken(payload), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: FLOW_TTL_SECONDS,
  });
}

export type OAuthFlowState = {
  state: string;
  codeVerifier: string;
  authorizationServerUrl: string;
  clientInformation: PendingAuthorization["clientInformation"];
};

export async function loadOAuthFlowState(): Promise<OAuthFlowState | null> {
  const store = await cookies();
  const raw = store.get(FLOW_COOKIE)?.value;
  if (!raw) return null;

  try {
    return JSON.parse(decryptToken(raw)) as OAuthFlowState;
  } catch {
    return null;
  }
}

export async function clearOAuthFlowState(): Promise<void> {
  const store = await cookies();
  store.delete(FLOW_COOKIE);
}
