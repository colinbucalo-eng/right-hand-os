import { NextResponse, type NextRequest } from "next/server";

import {
  clearOAuthFlowState,
  loadOAuthFlowState,
} from "@/lib/auth/robinhood-oauth-flow-cookie";
import { hasActiveRobinhoodSession } from "@/lib/auth/robinhood-session";
import { saveRobinhoodConnection } from "@/lib/services/robinhood-connection.service";
import { exchangeAuthorizationCode } from "@/lib/services/robinhood-oauth.service";

export const dynamic = "force-dynamic";

const SETTINGS_URL = "/dashboard/robinhood";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const oauthError = url.searchParams.get("error");

  const redirect = (status: "connected" | "error", detail?: string) => {
    const target = new URL(SETTINGS_URL, request.url);
    target.searchParams.set("robinhood", status);
    if (detail) target.searchParams.set("detail", detail);
    return NextResponse.redirect(target);
  };

  if (!(await hasActiveRobinhoodSession())) {
    return redirect("error", "session-expired");
  }

  if (oauthError) {
    return redirect("error", oauthError);
  }

  const flow = await loadOAuthFlowState();
  await clearOAuthFlowState();

  if (!flow || !code || !state || state !== flow.state) {
    return redirect("error", "invalid-state");
  }

  try {
    const tokens = await exchangeAuthorizationCode({
      code,
      codeVerifier: flow.codeVerifier,
      authorizationServerUrl: flow.authorizationServerUrl,
      clientInformation: flow.clientInformation,
    });

    await saveRobinhoodConnection({
      tokens,
      clientInformation: flow.clientInformation,
    });

    return redirect("connected");
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown-error";
    return redirect("error", message);
  }
}
