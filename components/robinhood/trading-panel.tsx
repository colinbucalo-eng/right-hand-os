"use client";

import { AlertTriangle, CheckCircle2, LineChart, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";

import {
  confirmRobinhoodOrder,
  disconnectRobinhoodAccount,
  fetchRobinhoodTools,
  proposeRobinhoodOrder,
  type ProposalView,
} from "@/app/dashboard/robinhood/actions";
import type { RobinhoodMcpTool } from "@/lib/mcp/robinhood-client";
import type { RobinhoodConnectionSummary } from "@/lib/services/robinhood-connection.service";

import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardDescription,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import { StatusBadge, type StatusBadgeVariant } from "@/components/ui/status-badge";

type Props = {
  connection: RobinhoodConnectionSummary;
  initialProposals: ProposalView[];
  callbackStatus?: string;
  callbackDetail?: string;
};

const STATUS_VARIANT: Record<ProposalView["status"], StatusBadgeVariant> = {
  PENDING: "pending",
  CONFIRMED: "scheduled",
  EXECUTED: "active",
  FAILED: "warning",
  EXPIRED: "neutral",
  CANCELLED: "neutral",
};

export function RobinhoodTradingPanel({
  connection,
  initialProposals,
  callbackStatus,
  callbackDetail,
}: Props) {
  const [proposals, setProposals] = useState(initialProposals);
  const [tools, setTools] = useState<RobinhoodMcpTool[] | null>(null);
  const [toolsError, setToolsError] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState("");
  const [argumentsText, setArgumentsText] = useState("{}");
  const [summary, setSummary] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoadingTools, startLoadingTools] = useTransition();
  const [isProposing, startProposing] = useTransition();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [isConfirming, startConfirming] = useTransition();
  const [isDisconnecting, startDisconnecting] = useTransition();

  // Tracked in state (updated from an effect, not read inline during render)
  // so proposal-expiry checks below stay pure per React's render rules.
  const [nowMs, setNowMs] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNowMs(Date.now());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  const selectedToolSchema = useMemo(
    () => tools?.find((tool) => tool.name === selectedTool)?.inputSchema,
    [tools, selectedTool],
  );

  function upsertProposal(proposal: ProposalView) {
    setProposals((prev) => {
      const withoutExisting = prev.filter((item) => item.id !== proposal.id);
      return [proposal, ...withoutExisting];
    });
  }

  function handleLoadTools() {
    setToolsError(null);
    startLoadingTools(async () => {
      const result = await fetchRobinhoodTools();
      if (!result.ok) {
        setToolsError(result.error);
        return;
      }
      setTools(result.data);
    });
  }

  function handlePropose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const formData = new FormData();
    formData.set("toolName", selectedTool);
    formData.set("arguments", argumentsText);
    formData.set("summary", summary || selectedTool);

    startProposing(async () => {
      const result = await proposeRobinhoodOrder(formData);
      if (!result.ok) {
        setFormError(result.error);
        return;
      }
      upsertProposal(result.data);
      setSummary("");
    });
  }

  function handleConfirm(proposalId: string) {
    setConfirmingId(proposalId);
    const formData = new FormData();
    formData.set("proposalId", proposalId);

    startConfirming(async () => {
      const result = await confirmRobinhoodOrder(formData);
      setConfirmingId(null);
      if (!result.ok) {
        setFormError(result.error);
        return;
      }
      upsertProposal(result.data);
    });
  }

  function handleDisconnect() {
    startDisconnecting(async () => {
      await disconnectRobinhoodAccount();
      window.location.reload();
    });
  }

  return (
    <div className="flex flex-col gap-6">
      {callbackStatus ? (
        <div
          className={
            callbackStatus === "connected"
              ? "flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
              : "flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-400"
          }
        >
          {callbackStatus === "connected" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          {callbackStatus === "connected"
            ? "Robinhood account connected."
            : `Could not connect Robinhood account${callbackDetail ? `: ${callbackDetail}` : "."}`}
        </div>
      ) : null}

      <PremiumCard variant="elevated" glow>
        <PremiumCardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-gold-muted text-brand-gold">
                <LineChart className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <PremiumCardTitle>
                  {connection.connected ? "Robinhood connected" : "No account connected"}
                </PremiumCardTitle>
                <PremiumCardDescription className="mt-1.5 leading-relaxed">
                  {connection.connected
                    ? `Scope: ${connection.scope ?? "unknown"}${
                        connection.robinhoodAccountId
                          ? ` · Account ${connection.robinhoodAccountId}`
                          : ""
                      }`
                    : "Connect an account to discover its trading tools and place orders."}
                </PremiumCardDescription>
              </div>
            </div>
            {connection.connected ? (
              <button
                onClick={handleDisconnect}
                disabled={isDisconnecting}
                className="shrink-0 rounded-xl border border-border-premium px-3.5 py-2 text-sm text-muted transition-colors hover:border-rose-500/40 hover:text-rose-400 disabled:opacity-50"
              >
                {isDisconnecting ? "Disconnecting…" : "Disconnect"}
              </button>
            ) : (
              <a
                href="/api/integrations/robinhood/connect"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-medium text-brand-navy"
              >
                Connect Robinhood
              </a>
            )}
          </div>
        </PremiumCardHeader>
      </PremiumCard>

      {connection.connected ? (
        <>
          <PremiumCard variant="elevated" glow>
            <PremiumCardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <PremiumCardTitle>Available MCP tools</PremiumCardTitle>
                  <PremiumCardDescription>
                    Discovered live from the connected account — nothing here is hardcoded.
                  </PremiumCardDescription>
                </div>
                <button
                  onClick={handleLoadTools}
                  disabled={isLoadingTools}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border-premium px-3.5 py-2 text-sm text-muted transition-colors hover:border-brand-gold/40 hover:text-brand-white disabled:opacity-50"
                >
                  <RefreshCw
                    className={isLoadingTools ? "h-3.5 w-3.5 animate-spin" : "h-3.5 w-3.5"}
                    aria-hidden="true"
                  />
                  {isLoadingTools ? "Loading…" : tools ? "Refresh" : "Load tools"}
                </button>
              </div>
            </PremiumCardHeader>
            <PremiumCardContent>
              {toolsError ? (
                <p className="text-sm text-rose-400">{toolsError}</p>
              ) : tools && tools.length === 0 ? (
                <p className="text-sm text-muted">
                  This account reported no available tools.
                </p>
              ) : tools ? (
                <ul className="grid gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool.name}
                      className="rounded-xl border border-border-premium bg-surface/60 px-3 py-2.5 text-sm"
                    >
                      <p className="font-mono text-brand-white">{tool.name}</p>
                      {tool.description ? (
                        <p className="mt-1 text-muted">{tool.description}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">
                  Load the tool list before proposing a trade so you&apos;re calling a
                  tool that actually exists on this account.
                </p>
              )}
            </PremiumCardContent>
          </PremiumCard>

          <PremiumCard variant="elevated" glow>
            <PremiumCardHeader>
              <PremiumCardTitle>Propose a trade</PremiumCardTitle>
              <PremiumCardDescription>
                Step 1 of 2 — this only records what would be sent to Robinhood.
                Nothing executes until you confirm it below.
              </PremiumCardDescription>
            </PremiumCardHeader>
            <PremiumCardContent>
              <form onSubmit={handlePropose} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Tool
                  </span>
                  <select
                    value={selectedTool}
                    onChange={(event) => setSelectedTool(event.target.value)}
                    disabled={!tools || tools.length === 0}
                    className="rounded-xl border border-border-premium bg-surface/60 px-3.5 py-2.5 text-brand-white focus:border-brand-gold/40 focus:outline-none"
                  >
                    <option value="">Select a tool…</option>
                    {tools?.map((tool) => (
                      <option key={tool.name} value={tool.name}>
                        {tool.name}
                      </option>
                    ))}
                  </select>
                </label>

                {selectedToolSchema ? (
                  <pre className="max-h-40 overflow-auto rounded-xl border border-border-premium bg-surface/60 p-3 text-xs text-muted">
                    {JSON.stringify(selectedToolSchema, null, 2)}
                  </pre>
                ) : null}

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Arguments (JSON)
                  </span>
                  <textarea
                    value={argumentsText}
                    onChange={(event) => setArgumentsText(event.target.value)}
                    rows={5}
                    spellCheck={false}
                    className="rounded-xl border border-border-premium bg-surface/60 px-3.5 py-2.5 font-mono text-xs text-brand-white focus:border-brand-gold/40 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Summary (for your own review below)
                  </span>
                  <input
                    value={summary}
                    onChange={(event) => setSummary(event.target.value)}
                    placeholder="e.g. Buy 5 shares of AAPL at market"
                    className="rounded-xl border border-border-premium bg-surface/60 px-3.5 py-2.5 text-sm text-brand-white placeholder:text-muted-foreground focus:border-brand-gold/40 focus:outline-none"
                  />
                </label>

                {formError ? (
                  <p className="text-sm text-rose-400" role="alert">
                    {formError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isProposing || !selectedTool}
                  className="inline-flex items-center justify-center rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-medium text-brand-navy disabled:opacity-50"
                >
                  {isProposing ? "Reviewing…" : "Review trade"}
                </button>
              </form>
            </PremiumCardContent>
          </PremiumCard>

          <PremiumCard variant="elevated" glow>
            <PremiumCardHeader>
              <PremiumCardTitle>Proposals</PremiumCardTitle>
              <PremiumCardDescription>
                Step 2 of 2 — confirm a pending proposal to actually submit it to
                Robinhood. Proposals expire 5 minutes after they&apos;re created.
              </PremiumCardDescription>
            </PremiumCardHeader>
            <PremiumCardContent>
              {proposals.length === 0 ? (
                <p className="text-sm text-muted">No trade proposals yet.</p>
              ) : (
                <ul className="divide-y divide-border-premium">
                  {proposals.map((proposal) => {
                    const expired =
                      proposal.status === "PENDING" &&
                      nowMs !== null &&
                      new Date(proposal.expiresAt).getTime() < nowMs;
                    return (
                      <li
                        key={proposal.id}
                        className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-brand-white">
                            {proposal.summary}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-muted">
                            {proposal.mcpToolName}
                          </p>
                          {proposal.errorMessage ? (
                            <p className="mt-1 text-xs text-rose-400">
                              {proposal.errorMessage}
                            </p>
                          ) : null}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <StatusBadge
                            label={expired ? "Expired" : proposal.status}
                            variant={
                              expired ? "neutral" : STATUS_VARIANT[proposal.status]
                            }
                          />
                          {proposal.status === "PENDING" && !expired ? (
                            <button
                              onClick={() => handleConfirm(proposal.id)}
                              disabled={isConfirming && confirmingId === proposal.id}
                              className="rounded-xl bg-brand-gold px-3 py-1.5 text-xs font-medium text-brand-navy disabled:opacity-50"
                            >
                              {isConfirming && confirmingId === proposal.id
                                ? "Submitting…"
                                : "Confirm & submit"}
                            </button>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </PremiumCardContent>
          </PremiumCard>
        </>
      ) : null}
    </div>
  );
}
