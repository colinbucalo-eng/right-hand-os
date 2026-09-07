import { NextResponse } from "next/server";

import { saveOAuthFlowState } from "@/lib/auth/robinhood-oauth-flow-cookie";
import { hasActiveRobinhoodSession } from "@/lib/auth/robinhood-session";
import { buildAuthorizationRequest } from "@/lib/services/robinhood-oauth.service";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await hasActiveRobinhoodSession())) {
    return NextResponse.json(
      { error: "Robinhood integration is locked. Unlock it from Settings first." },
      { status: 401 },
    );
  }

  try {
    const pending = await buildAuthorizationRequest();
    await saveOAuthFlowState(pending);
    return NextResponse.redirect(pending.authorizationUrl);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Could not start Robinhood authorization: ${message}` },
      { status: 500 },
    );
  }
}
