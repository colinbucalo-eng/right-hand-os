"use server";

import { revalidatePath } from "next/cache";

import {
  endRobinhoodSession,
  requireRobinhoodSession,
  startRobinhoodSession,
  verifyPassphrase,
} from "@/lib/auth/robinhood-session";
import { disconnectRobinhood } from "@/lib/services/robinhood-connection.service";
import {
  confirmRobinhoodProposal,
  listAvailableRobinhoodTools,
  proposeRobinhoodToolCall,
  type RobinhoodMcpTool,
} from "@/lib/services/robinhood-trading.service";
import type { RobinhoodOrderProposal } from "@prisma/client";

export type ProposalView = {
  id: string;
  summary: string;
  mcpToolName: string;
  status: RobinhoodOrderProposal["status"];
  createdAt: string;
  expiresAt: string;
  errorMessage: string | null;
};

function toProposalView(proposal: RobinhoodOrderProposal): ProposalView {
  return {
    id: proposal.id,
    summary: proposal.summary,
    mcpToolName: proposal.mcpToolName,
    status: proposal.status,
    createdAt: proposal.createdAt.toISOString(),
    expiresAt: proposal.expiresAt.toISOString(),
    errorMessage: proposal.errorMessage,
  };
}

// TODO(auth): Right Hand OS doesn't have Clerk + RBAC wired up yet (see
// PROJECT_BIBLE.md §7-8). Every action below currently gates on a single
// shared passphrase instead of an OWNER-role session — swap
// requireRobinhoodSession() for a real `auth()` + role check as soon as
// Clerk lands, since this feature can move real money.

const PATH = "/dashboard/robinhood";

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function toError(error: unknown): string {
  return error instanceof Error ? error.message : "Unexpected error.";
}

export async function unlockRobinhoodSession(
  formData: FormData,
): Promise<ActionResult> {
  const passphrase = String(formData.get("passphrase") ?? "");
  try {
    if (!passphrase || !verifyPassphrase(passphrase)) {
      return { ok: false, error: "Incorrect passphrase." };
    }
    await startRobinhoodSession();
    revalidatePath(PATH);
    return { ok: true, data: undefined };
  } catch (error) {
    return { ok: false, error: toError(error) };
  }
}

export async function lockRobinhoodSession(): Promise<void> {
  await endRobinhoodSession();
  revalidatePath(PATH);
}

export async function disconnectRobinhoodAccount(): Promise<ActionResult> {
  try {
    await requireRobinhoodSession();
    await disconnectRobinhood();
    revalidatePath(PATH);
    return { ok: true, data: undefined };
  } catch (error) {
    return { ok: false, error: toError(error) };
  }
}

export async function fetchRobinhoodTools(): Promise<
  ActionResult<RobinhoodMcpTool[]>
> {
  try {
    await requireRobinhoodSession();
    const tools = await listAvailableRobinhoodTools();
    return { ok: true, data: tools };
  } catch (error) {
    return { ok: false, error: toError(error) };
  }
}

export async function proposeRobinhoodOrder(
  formData: FormData,
): Promise<ActionResult<ProposalView>> {
  try {
    await requireRobinhoodSession();

    const toolName = String(formData.get("toolName") ?? "");
    const argumentsRaw = String(formData.get("arguments") ?? "{}");
    const summary = String(formData.get("summary") ?? toolName);

    if (!toolName) {
      return { ok: false, error: "Choose a tool to call." };
    }

    let parsedArguments: Record<string, unknown>;
    try {
      parsedArguments = JSON.parse(argumentsRaw);
    } catch {
      return { ok: false, error: "Arguments must be valid JSON." };
    }

    const proposal = await proposeRobinhoodToolCall({
      toolName,
      arguments: parsedArguments,
      summary,
    });

    revalidatePath(PATH);
    return { ok: true, data: toProposalView(proposal) };
  } catch (error) {
    return { ok: false, error: toError(error) };
  }
}

export async function confirmRobinhoodOrder(
  formData: FormData,
): Promise<ActionResult<ProposalView>> {
  try {
    await requireRobinhoodSession();
    const proposalId = String(formData.get("proposalId") ?? "");
    if (!proposalId) {
      return { ok: false, error: "Missing proposal id." };
    }
    const proposal = await confirmRobinhoodProposal(proposalId);
    revalidatePath(PATH);
    return { ok: true, data: toProposalView(proposal) };
  } catch (error) {
    return { ok: false, error: toError(error) };
  }
}
