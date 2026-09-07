import { Prisma, type RobinhoodOrderProposal } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import {
  callRobinhoodTool,
  listRobinhoodTools,
  type RobinhoodMcpTool,
} from "@/lib/mcp/robinhood-client";

export type { RobinhoodMcpTool };
import {
  getRobinhoodConnection,
  getValidRobinhoodAccessToken,
} from "@/lib/services/robinhood-connection.service";

const PROPOSAL_TTL_MS = 5 * 60 * 1000;

export async function listAvailableRobinhoodTools(): Promise<RobinhoodMcpTool[]> {
  const accessToken = await getValidRobinhoodAccessToken();
  return listRobinhoodTools(accessToken);
}

/**
 * Step 1 of the trade flow: record what would be sent to Robinhood without
 * calling the MCP tool. Nothing executes until {@link confirmRobinhoodProposal}
 * is called separately by the person reviewing this proposal.
 */
export async function proposeRobinhoodToolCall(params: {
  toolName: string;
  arguments: Record<string, unknown>;
  summary: string;
  proposedById?: string;
}): Promise<RobinhoodOrderProposal> {
  const connection = await getRobinhoodConnection();
  if (!connection) {
    throw new Error("No Robinhood account is connected.");
  }

  return prisma.robinhoodOrderProposal.create({
    data: {
      connectionId: connection.id,
      mcpToolName: params.toolName,
      mcpArguments: params.arguments as Prisma.InputJsonValue,
      summary: params.summary,
      status: "PENDING",
      proposedById: params.proposedById,
      expiresAt: new Date(Date.now() + PROPOSAL_TTL_MS),
    },
  });
}

function summarizeToolError(content: unknown): string {
  if (Array.isArray(content)) {
    const text = content
      .map((block) =>
        typeof block === "object" && block && "text" in block
          ? String((block as { text?: unknown }).text ?? "")
          : "",
      )
      .filter(Boolean)
      .join(" ");
    if (text) return text;
  }
  return "Robinhood reported an error executing this tool call.";
}

/**
 * Step 2 of the trade flow: actually calls the MCP tool. Only proceeds if the
 * proposal is still PENDING and hasn't expired — a stale or already-actioned
 * proposal is never re-executed.
 */
export async function confirmRobinhoodProposal(
  proposalId: string,
): Promise<RobinhoodOrderProposal> {
  const proposal = await prisma.robinhoodOrderProposal.findUnique({
    where: { id: proposalId },
  });
  if (!proposal) {
    throw new Error("Trade proposal not found.");
  }
  if (proposal.status !== "PENDING") {
    throw new Error(
      `This proposal is already ${proposal.status.toLowerCase()} and cannot be confirmed again.`,
    );
  }
  if (proposal.expiresAt.getTime() < Date.now()) {
    await prisma.robinhoodOrderProposal.update({
      where: { id: proposal.id },
      data: { status: "EXPIRED" },
    });
    throw new Error(
      "This trade proposal expired before it was confirmed. Review the details and propose it again.",
    );
  }

  await prisma.robinhoodOrderProposal.update({
    where: { id: proposal.id },
    data: { status: "CONFIRMED", confirmedAt: new Date() },
  });

  const accessToken = await getValidRobinhoodAccessToken();

  try {
    const result = await callRobinhoodTool(
      accessToken,
      proposal.mcpToolName,
      proposal.mcpArguments as Record<string, unknown>,
    );

    return prisma.robinhoodOrderProposal.update({
      where: { id: proposal.id },
      data: {
        status: result.isError ? "FAILED" : "EXECUTED",
        resultPayload: result.content as Prisma.InputJsonValue,
        errorMessage: result.isError
          ? summarizeToolError(result.content)
          : null,
      },
    });
  } catch (error) {
    return prisma.robinhoodOrderProposal.update({
      where: { id: proposal.id },
      data: {
        status: "FAILED",
        errorMessage: error instanceof Error ? error.message : String(error),
      },
    });
  }
}

export async function getRobinhoodProposal(
  id: string,
): Promise<RobinhoodOrderProposal | null> {
  return prisma.robinhoodOrderProposal.findUnique({ where: { id } });
}

export async function listRecentRobinhoodProposals(
  limit = 20,
): Promise<RobinhoodOrderProposal[]> {
  return prisma.robinhoodOrderProposal.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
