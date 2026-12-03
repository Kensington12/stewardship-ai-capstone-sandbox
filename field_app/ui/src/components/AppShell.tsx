import { useLiveQuery } from "dexie-react-hooks";
import { FileText, KeyRound, List, PenLine, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useCallback, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

import { db } from "../db";
import { plural } from "../format";
import type { SyncOutcome } from "../sync";
import { useAutoSync } from "../useAutoSync";
import { useConnection } from "../useConnection";
import { useToast } from "./Toast";

const NAV = [
  { to: "/capture", label: "Capture", icon: PenLine },
  { to: "/records", label: "Records", icon: List },
  { to: "/sync", label: "Sync", icon: RefreshCw },
  { to: "/reports", label: "Reports", icon: FileText },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { online, serverUp } = useConnection();
  const toast = useToast();
  const waiting = useLiveQuery(() => db.records.where("syncStatus").equals("pending").count(), [], 0);
  const attention = useLiveQuery(
    () => db.records.where("syncStatus").anyOf("error", "conflict").count(),
    [],
    0,
  );

  const hasKey = useLiveQuery(async () => !!(await db.meta.get("syncKey"))?.value, [], true);

  const onSync = useCallback(
    (outcome: SyncOutcome) => {
      if (outcome.kind !== "done") return;
      if (outcome.synced) toast(`${plural(outcome.synced, "record")} synced to the central system.`);
      if (outcome.conflicts || outcome.errors)
        toast(`${plural(outcome.conflicts + outcome.errors, "record")} need your attention. Open Sync.`, "error");
    },
    [toast],
  );
  useAutoSync(onSync);

  const connection = !online
    ? "offline, saving on this device"
    : serverUp
      ? "online, connected to the central system"
      : "online, but the central system can't be reached";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-line-soft bg-canvas/95 px-4 py-4 backdrop-blur md:px-12">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link to="/capture" className="text-xl font-bold tracking-tight text-ink no-underline hover:text-ink">
              Field Capture
            </Link>

            <div className="flex flex-wrap items-center gap-1.5">
              <nav aria-label="Main" className="hidden items-center gap-1.5 md:flex">
                {NAV.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `relative inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-[15px] font-medium no-underline transition-colors ${
                        isActive ? "bg-accent-soft text-ink hover:text-ink" : "text-ink-2 hover:bg-surface-2 hover:text-ink"
                      }`
                    }
                  >
                    {label}
                    {to === "/sync" && attention > 0 && (
                      <span className="rounded-full bg-concern px-2 py-0.5 text-xs font-bold text-on-accent">
                        {attention}
                        <span className="sr-only"> need attention</span>
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              {!hasKey && (
                <Link
                  to="/sync"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-watch-line px-3.5 text-sm font-medium text-watch no-underline hover:text-watch md:ml-2"
                >
                  <KeyRound className="size-4" aria-hidden="true" />
                  Add sync key
                </Link>
              )}
              {waiting > 0 && (
                <Link
                  to="/sync"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent-line px-3.5 text-sm font-medium text-ink no-underline hover:text-ink md:ml-2"
                >
                  <span className="size-2 rounded-full bg-watch" aria-hidden="true" />
                  {waiting} waiting<span className="hidden sm:inline"> to sync</span>
                </Link>
              )}
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-[13px] text-subtle" aria-live="polite">
            {online ? (
              <Wifi className="size-3.5 text-accent" aria-hidden="true" />
            ) : (
              <WifiOff className="size-3.5 text-watch" aria-hidden="true" />
            )}
            Connection: {connection}
          </p>
        </div>
      </header>

      <main className="min-w-0 flex-1 px-4 pt-8 pb-28 md:px-12 md:pt-14 md:pb-20">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-7">{children}</div>
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 gap-1 border-t border-line-soft bg-surface px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold no-underline ${
                isActive ? "bg-accent-soft text-accent hover:text-accent" : "text-muted hover:text-ink"
              }`
            }
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
            {to === "/sync" && attention > 0 && (
              <span className="absolute top-1 right-[calc(50%-22px)] rounded-full bg-concern px-1.5 text-[11px] font-bold text-on-accent">
                {attention}
                <span className="sr-only"> need attention</span>
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
