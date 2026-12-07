"use client";

import { useEffect, useState } from "react";
import { Lock, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/AuthProvider";
import { cn } from "@/lib/utils";
import { pt, t } from "@/i18n/pt";
import { usePaywall } from "./PaywallProvider";

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

/** "faltam 6 dias", "falta 1 dia", "faltam 5 h": sem segundos a correr (calmo, não pressiona). */
export function trialLeftLabel(ms: number): string {
  if (ms >= 2 * DAY) return t(pt.trial.daysLeft, { n: Math.floor(ms / DAY) });
  if (ms >= DAY) return pt.trial.dayLeft;
  if (ms >= HOUR) return t(pt.trial.hoursLeft, { n: Math.floor(ms / HOUR) });
  return pt.trial.lessThanHour;
}

/**
 * Linha discreta no topo do app com o tempo restante do teste grátis.
 * Depois que acaba, vira o aviso "teste terminou" com o botão de assinar.
 */
export function TrialBanner() {
  const { user } = useAuth();
  const paywall = usePaywall();
  const [now, setNow] = useState<number | null>(null); // só no navegador (evita diferença com o servidor)

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!user || now === null || user.role === "ADMIN") return null;
  const paid = ["active", "trialing"].includes(user.subscriptionStatus ?? "");
  if (paid || !user.trialEndsAt) return null;

  const left = new Date(user.trialEndsAt).getTime() - now;
  const ended = left <= 0;
  const urgent = !ended && left < DAY;

  return (
    <div
      role={ended ? "alert" : "status"}
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border px-4 py-2.5 text-sm",
        ended
          ? "border-destructive/40 bg-destructive/10 text-destructive"
          : urgent
            ? "border-perfect/40 bg-perfect/10"
            : "border-border bg-card",
      )}
    >
      <span className="inline-flex items-center gap-2">
        {ended ? (
          <Lock className="size-4" aria-hidden />
        ) : (
          <Sparkles
            className={cn("size-4", urgent ? "text-perfect" : "text-primary")}
            aria-hidden
          />
        )}
        <span className={ended ? "font-medium" : "text-muted-foreground"}>
          {ended ? pt.trial.ended : trialLeftLabel(left)}
        </span>
      </span>
      <Button
        size="sm"
        variant={ended ? "default" : "ghost"}
        className={ended ? undefined : "h-7 text-primary hover:text-primary"}
        onClick={paywall.open}
      >
        {pt.trial.subscribe}
      </Button>
    </div>
  );
}
