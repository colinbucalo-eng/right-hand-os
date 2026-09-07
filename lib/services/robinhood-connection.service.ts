import type { OAuthClientInformationMixed, OAuthTokens } from "@modelcontextprotocol/sdk/shared/auth.js";

import { decryptToken, encryptToken } from "@/lib/crypto/token-cipher";
import { prisma } from "@/lib/db/prisma";
import { refreshRobinhoodTokens } from "@/lib/services/robinhood-oauth.service";

export type RobinhoodConnectionState = {
  id: string;
  accessToken: string;
  refreshToken?: string;
  tokenType: string;
  scope?: string;
  expiresAt?: Date;
  robinhoodAccountId?: string;
  clientInformation: OAuthClientInformationMixed;
};

function toClientInformation(row: {
  oauthClientId: string | null;
  oauthClientSecretCipher: string | null;
}): OAuthClientInformationMixed {
  if (!row.oauthClientId) {
    throw new Error(
      "Robinhood connection is missing its OAuth client_id — reconnect the account.",
    );
  }
  return {
    client_id: row.oauthClientId,
    client_secret: row.oauthClientSecretCipher
      ? decryptToken(row.oauthClientSecretCipher)
      : undefined,
    redirect_uris: [],
  };
}

export async function saveRobinhoodConnection(params: {
  tokens: OAuthTokens;
  clientInformation: OAuthClientInformationMixed;
  connectedById?: string;
}): Promise<void> {
  const { tokens, clientInformation, connectedById } = params;

  const data = {
    accessTokenCipher: encryptToken(tokens.access_token),
    refreshTokenCipher: tokens.refresh_token
      ? encryptToken(tokens.refresh_token)
      : null,
    tokenType: tokens.token_type ?? "Bearer",
    scope: tokens.scope ?? null,
    expiresAt: tokens.expires_in
      ? new Date(Date.now() + tokens.expires_in * 1000)
      : null,
    oauthClientId: clientInformation.client_id,
    oauthClientSecretCipher: clientInformation.client_secret
      ? encryptToken(clientInformation.client_secret)
      : null,
    connectedById: connectedById ?? null,
  };

  const existing = await prisma.robinhoodConnection.findFirst();
  if (existing) {
    await prisma.robinhoodConnection.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.robinhoodConnection.create({ data });
  }
}

export async function getRobinhoodConnection(): Promise<RobinhoodConnectionState | null> {
  const row = await prisma.robinhoodConnection.findFirst();
  if (!row) return null;

  return {
    id: row.id,
    accessToken: decryptToken(row.accessTokenCipher),
    refreshToken: row.refreshTokenCipher
      ? decryptToken(row.refreshTokenCipher)
      : undefined,
    tokenType: row.tokenType,
    scope: row.scope ?? undefined,
    expiresAt: row.expiresAt ?? undefined,
    robinhoodAccountId: row.robinhoodAccountId ?? undefined,
    clientInformation: toClientInformation(row),
  };
}

const EXPIRY_SKEW_MS = 60_000;

/** Returns a live access token, transparently refreshing it if it's expired
 * (or about to expire) and a refresh token is on file. */
export async function getValidRobinhoodAccessToken(): Promise<string> {
  const connection = await getRobinhoodConnection();
  if (!connection) {
    throw new Error("No Robinhood account is connected.");
  }

  const isExpired =
    connection.expiresAt !== undefined &&
    connection.expiresAt.getTime() - EXPIRY_SKEW_MS < Date.now();

  if (!isExpired) {
    return connection.accessToken;
  }

  if (!connection.refreshToken) {
    throw new Error(
      "Robinhood access token expired and no refresh token is on file — reconnect the account.",
    );
  }

  const tokens = await refreshRobinhoodTokens({
    refreshToken: connection.refreshToken,
    clientInformation: connection.clientInformation,
  });

  await saveRobinhoodConnection({
    tokens: {
      ...tokens,
      refresh_token: tokens.refresh_token ?? connection.refreshToken,
    },
    clientInformation: connection.clientInformation,
  });

  return tokens.access_token;
}

export async function disconnectRobinhood(): Promise<void> {
  await prisma.robinhoodConnection.deleteMany({});
}

export type RobinhoodConnectionSummary = {
  connected: boolean;
  robinhoodAccountId?: string;
  scope?: string;
  expiresAt?: Date;
};

/** Connection status without ever decrypting the stored tokens — safe to
 * pass straight to a client component. */
export async function getRobinhoodConnectionSummary(): Promise<RobinhoodConnectionSummary> {
  const row = await prisma.robinhoodConnection.findFirst({
    select: { robinhoodAccountId: true, scope: true, expiresAt: true },
  });
  if (!row) return { connected: false };
  return {
    connected: true,
    robinhoodAccountId: row.robinhoodAccountId ?? undefined,
    scope: row.scope ?? undefined,
    expiresAt: row.expiresAt ?? undefined,
  };
}
