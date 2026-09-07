import {
  discoverOAuthServerInfo,
  exchangeAuthorization,
  refreshAuthorization,
  registerClient,
  startAuthorization,
  type OAuthServerInfo,
} from "@modelcontextprotocol/sdk/client/auth.js";
import type {
  OAuthClientInformationFull,
  OAuthClientInformationMixed,
  OAuthClientMetadata,
  OAuthTokens,
} from "@modelcontextprotocol/sdk/shared/auth.js";

const DEFAULT_MCP_URL = "https://agent.robinhood.com/mcp/trading";
const DISCOVERY_TIMEOUT_MS = 15_000;

export function getRobinhoodMcpUrl(): URL {
  return new URL(process.env.ROBINHOOD_MCP_URL || DEFAULT_MCP_URL);
}

/** Plain `fetch` can hang indefinitely against an unreachable or
 * slow-to-respond host. All OAuth discovery/token calls below pass this so
 * they fail with a clear error instead of hanging the request. */
function fetchWithTimeout(url: string | URL, init?: RequestInit) {
  return fetch(url, { ...init, signal: AbortSignal.timeout(DISCOVERY_TIMEOUT_MS) });
}

function getRedirectUri(): string {
  const uri = process.env.ROBINHOOD_OAUTH_REDIRECT_URI;
  if (!uri) {
    throw new Error(
      "ROBINHOOD_OAUTH_REDIRECT_URI is not set. It must exactly match the redirect URI registered with Robinhood (or submitted during dynamic client registration).",
    );
  }
  return uri;
}

function getClientMetadata(): OAuthClientMetadata {
  return {
    client_name: "Right Hand OS",
    redirect_uris: [getRedirectUri()],
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: process.env.ROBINHOOD_OAUTH_CLIENT_SECRET
      ? "client_secret_post"
      : "none",
  };
}

/**
 * Statically-registered client info takes priority (the expected path for a
 * real brokerage integration — Robinhood almost certainly requires a
 * developer-portal app registration for order-placement scopes, not open
 * dynamic client registration). Falls back to RFC 7591 Dynamic Client
 * Registration only if no client ID is configured and the authorization
 * server advertises a registration_endpoint.
 */
async function resolveClientInformation(
  serverInfo: OAuthServerInfo,
): Promise<OAuthClientInformationFull> {
  const staticClientId = process.env.ROBINHOOD_OAUTH_CLIENT_ID;
  if (staticClientId) {
    return {
      client_id: staticClientId,
      client_secret: process.env.ROBINHOOD_OAUTH_CLIENT_SECRET,
      redirect_uris: [getRedirectUri()],
    };
  }

  if (!serverInfo.authorizationServerMetadata?.registration_endpoint) {
    throw new Error(
      "No ROBINHOOD_OAUTH_CLIENT_ID is configured and Robinhood's authorization server does not advertise dynamic client registration. Register an app in the Robinhood developer portal and set ROBINHOOD_OAUTH_CLIENT_ID / ROBINHOOD_OAUTH_CLIENT_SECRET.",
    );
  }

  return registerClient(serverInfo.authorizationServerUrl, {
    metadata: serverInfo.authorizationServerMetadata,
    clientMetadata: getClientMetadata(),
    fetchFn: fetchWithTimeout,
  });
}

export async function discoverRobinhoodServerInfo(): Promise<OAuthServerInfo> {
  return discoverOAuthServerInfo(getRobinhoodMcpUrl(), {
    fetchFn: fetchWithTimeout,
  });
}

export type PendingAuthorization = {
  authorizationUrl: string;
  state: string;
  codeVerifier: string;
  authorizationServerUrl: string;
  clientInformation: OAuthClientInformationMixed;
};

export async function buildAuthorizationRequest(): Promise<PendingAuthorization> {
  const serverInfo = await discoverRobinhoodServerInfo();
  const clientInformation = await resolveClientInformation(serverInfo);
  const state = crypto.randomUUID();

  const { authorizationUrl, codeVerifier } = await startAuthorization(
    serverInfo.authorizationServerUrl,
    {
      metadata: serverInfo.authorizationServerMetadata,
      clientInformation,
      redirectUrl: getRedirectUri(),
      scope: process.env.ROBINHOOD_OAUTH_SCOPE,
      state,
      resource: getRobinhoodMcpUrl(),
    },
  );

  return {
    authorizationUrl: authorizationUrl.toString(),
    state,
    codeVerifier,
    authorizationServerUrl: serverInfo.authorizationServerUrl,
    clientInformation,
  };
}

export async function exchangeAuthorizationCode(params: {
  code: string;
  codeVerifier: string;
  authorizationServerUrl: string;
  clientInformation: OAuthClientInformationMixed;
}): Promise<OAuthTokens> {
  return exchangeAuthorization(params.authorizationServerUrl, {
    clientInformation: params.clientInformation,
    authorizationCode: params.code,
    codeVerifier: params.codeVerifier,
    redirectUri: getRedirectUri(),
    resource: getRobinhoodMcpUrl(),
    fetchFn: fetchWithTimeout,
  });
}

export async function refreshRobinhoodTokens(params: {
  refreshToken: string;
  clientInformation: OAuthClientInformationMixed;
}): Promise<OAuthTokens> {
  const serverInfo = await discoverRobinhoodServerInfo();
  return refreshAuthorization(serverInfo.authorizationServerUrl, {
    metadata: serverInfo.authorizationServerMetadata,
    clientInformation: params.clientInformation,
    refreshToken: params.refreshToken,
    resource: getRobinhoodMcpUrl(),
    fetchFn: fetchWithTimeout,
  });
}
