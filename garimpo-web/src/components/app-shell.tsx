import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CreditCard,
  History,
  LayoutGrid,
  Radio,
  Send,
  Settings,
  ShieldCheck,
  Siren,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FEATURES } from "@/config/features";
import { TrialBanner } from "@/features/billing/TrialBanner";
import { useAuth } from "@/features/auth/AuthProvider";
import { useDestinations, useMonitor } from "@/hooks/useGarimpo";
import { pt } from "@/i18n/pt";
import { cn } from "@/lib/utils";

type NavPath =
  | "/app/alerts"
  | "/app/results"
  | "/app/settings"
  | "/app/destinations"
  | "/app/monitor"
  | "/app/history"
  | "/app/billing"
  | "/app/admin";

interface NavItem {
  to: NavPath;
  label: string;
  icon: typeof LayoutGrid;
  /** Item escondido enquanto o sinalizador estiver desligado. */
  enabled: boolean;
  adminOnly?: boolean;
}

/** Núcleo do produto primeiro; o resto só aparece se o sinalizador correspondente estiver ligado. */
const navItems = (): NavItem[] => [
  { to: "/app/results", label: pt.nav.results, icon: LayoutGrid, enabled: true },
  { to: "/app/alerts", label: pt.nav.alerts, icon: Siren, enabled: true },
  { to: "/app/settings", label: pt.nav.settings, icon: Settings, enabled: true },
  {
    to: "/app/destinations",
    label: pt.nav.destinations,
    icon: Send,
    enabled: FEATURES.destinationsPage,
  },
  { to: "/app/monitor", label: pt.nav.monitor, icon: Radio, enabled: FEATURES.monitorPage },
  { to: "/app/history", label: pt.nav.history, icon: History, enabled: FEATURES.history },
  { to: "/app/billing", label: pt.nav.billing, icon: CreditCard, enabled: FEATURES.billing },
  {
    to: "/app/admin",
    label: pt.nav.admin,
    icon: ShieldCheck,
    enabled: FEATURES.admin,
    adminOnly: true,
  },
];

function useVisibleNav(): NavItem[] {
  const { user } = useAuth();
  return navItems().filter((item) => item.enabled && (!item.adminOnly || user?.role === "ADMIN"));
}

/** Estado do monitor, em palavras (não só uma bolinha): leva à página de alertas, onde se liga/desliga. */
function MonitorStatus({ className }: { className?: string }) {
  const { data } = useMonitor();
  const state = data?.state ?? "PAUSED";
  const on = state === "ACTIVE";
  const limited = state === "RATE_LIMITED" || state === "DEGRADED";
  const label = on ? pt.shell.monitorOn : limited ? pt.shell.monitorLimited : pt.shell.monitorOff;
  return (
    <Link
      href="/app/alerts"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        on
          ? "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15"
          : limited
            ? "border-perfect/40 bg-perfect/10 text-foreground hover:bg-perfect/15"
            : "border-border bg-muted/50 text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          on ? "bg-primary pulse-dot" : limited ? "bg-perfect" : "bg-muted-foreground/60",
        )}
        aria-hidden
      />
      {label}
    </Link>
  );
}

function Banners() {
  const { data: destinations } = useDestinations();
  const { data: monitor } = useMonitor();
  const banners: ReactNode[] = [];

  if (destinations && destinations.filter((d) => d.status === "LINKED").length === 0) {
    banners.push(
      <div key="dest" className="flex flex-wrap items-center justify-between gap-2">
        <span>{pt.banners.noDestination}</span>
        <Button asChild size="sm" variant="secondary">
          <Link href="/app/settings?tab=telegram">{pt.banners.noDestinationCta}</Link>
        </Button>
      </div>,
    );
  }
  if (monitor?.state === "RATE_LIMITED") {
    banners.push(<div key="rate">{pt.banners.rateLimited}</div>);
  }

  if (!banners.length) return null;
  return (
    <div className="space-y-2" aria-live="polite">
      {banners.map((banner, index) => (
        <div
          key={index}
          className="rounded-xl border border-primary/20 bg-accent/50 px-4 py-2.5 text-sm text-accent-foreground"
        >
          {banner}
        </div>
      ))}
    </div>
  );
}

function isActive(pathname: string, to: NavPath): boolean {
  return pathname === to || pathname.startsWith(`${to}/`);
}

function NavLinks() {
  const items = useVisibleNav();
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const active = isActive(pathname, item.to);
        return (
          <Link
            key={item.to}
            href={item.to}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
              active
                ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
            )}
          >
            <item.icon
              className={cn("size-4", active ? "text-primary" : "")}
              strokeWidth={1.75}
              aria-hidden
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function UserMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          aria-label={user?.email ?? pt.shell.account}
        >
          {user?.email ? (
            <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary uppercase">
              {user.email[0]}
            </span>
          ) : (
            <UserRound className="size-5" strokeWidth={1.75} aria-hidden />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel className="flex items-center justify-between gap-3">
          <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
          {FEATURES.billing ? <Badge variant="secondary">{user?.plan}</Badge> : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/app/settings">{pt.nav.settings}</Link>
        </DropdownMenuItem>
        {FEATURES.billing ? (
          <DropdownMenuItem asChild>
            <Link href="/app/billing">{pt.nav.billing}</Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            await logout();
            router.push("/login");
          }}
        >
          {pt.common.logout}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const items = useVisibleNav();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar px-3 py-5 lg:flex">
        <Link href="/app/results" className="mb-8 px-2" aria-label={pt.brand.name}>
          <Logo />
        </Link>
        <NavLinks />
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Link href="/app/results" className="lg:hidden" aria-label={pt.brand.name}>
                <Logo compact />
              </Link>
              <MonitorStatus />
            </div>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <UserMenu />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl space-y-6 px-4 pt-6 pb-28 sm:px-6 lg:pt-8 lg:pb-16">
          <TrialBanner />
          <Banners />
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {items.map((item) => {
          const active = isActive(pathname, item.to);
          return (
            <Link
              key={item.to}
              href={item.to}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <item.icon className="size-5" strokeWidth={1.75} aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
