import { hasActiveRobinhoodSession } from "@/lib/auth/robinhood-session";
import { getRobinhoodConnectionSummary } from "@/lib/services/robinhood-connection.service";
import { listRecentRobinhoodProposals } from "@/lib/services/robinhood-trading.service";

import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { RobinhoodTradingPanel } from "@/components/robinhood/trading-panel";
import { RobinhoodUnlockForm } from "@/components/robinhood/unlock-form";

type PageProps = {
  searchParams: Promise<{ robinhood?: string; detail?: string }>;
};

export default async function RobinhoodPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const unlocked = await hasActiveRobinhoodSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Robinhood Trading"
        description="Connect a Robinhood account through its agentic trading MCP server and place trades with explicit, per-order confirmation."
        badge={
          <StatusBadge
            label={unlocked ? "Unlocked" : "Locked"}
            variant={unlocked ? "active" : "neutral"}
          />
        }
      />

      {!unlocked ? (
        <RobinhoodUnlockForm />
      ) : (
        <RobinhoodPanelData callbackStatus={params.robinhood} callbackDetail={params.detail} />
      )}
    </div>
  );
}

async function RobinhoodPanelData({
  callbackStatus,
  callbackDetail,
}: {
  callbackStatus?: string;
  callbackDetail?: string;
}) {
  const [connection, proposals] = await Promise.all([
    getRobinhoodConnectionSummary(),
    listRecentRobinhoodProposals(),
  ]);

  return (
    <RobinhoodTradingPanel
      connection={connection}
      initialProposals={proposals.map((proposal) => ({
        id: proposal.id,
        summary: proposal.summary,
        mcpToolName: proposal.mcpToolName,
        status: proposal.status,
        createdAt: proposal.createdAt.toISOString(),
        expiresAt: proposal.expiresAt.toISOString(),
        errorMessage: proposal.errorMessage,
      }))}
      callbackStatus={callbackStatus}
      callbackDetail={callbackDetail}
    />
  );
}
