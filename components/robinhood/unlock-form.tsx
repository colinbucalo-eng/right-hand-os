"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { unlockRobinhoodSession } from "@/app/dashboard/robinhood/actions";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardDescription,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";

export function RobinhoodUnlockForm() {
  const router = useRouter();
  const [passphrase, setPassphrase] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.set("passphrase", passphrase);

    startTransition(async () => {
      const result = await unlockRobinhoodSession(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPassphrase("");
      router.refresh();
    });
  }

  return (
    <PremiumCard variant="elevated" glow className="max-w-lg">
      <PremiumCardHeader>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-gold-muted text-brand-gold">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <PremiumCardTitle>Locked</PremiumCardTitle>
            <PremiumCardDescription className="mt-1.5 leading-relaxed">
              This feature can place real trades with real money on a linked
              Robinhood account. Enter the admin passphrase to unlock it for
              this browser session (30 minutes).
            </PremiumCardDescription>
          </div>
        </div>
      </PremiumCardHeader>
      <PremiumCardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="password"
            name="passphrase"
            value={passphrase}
            onChange={(event) => setPassphrase(event.target.value)}
            placeholder="Admin passphrase"
            autoComplete="off"
            className="rounded-xl border border-border-premium bg-surface/60 px-3.5 py-2.5 text-sm text-brand-white placeholder:text-muted-foreground focus:border-brand-gold/40 focus:outline-none"
          />
          {error ? (
            <p className="text-sm text-rose-400" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={isPending || !passphrase}
            className="inline-flex items-center justify-center rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-medium text-brand-navy transition-opacity disabled:opacity-50"
          >
            {isPending ? "Unlocking…" : "Unlock"}
          </button>
        </form>
      </PremiumCardContent>
    </PremiumCard>
  );
}
