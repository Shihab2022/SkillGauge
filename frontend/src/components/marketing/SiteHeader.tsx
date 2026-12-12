"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { BrandLogo } from "@/components/brand/Logo";
import { useLogout } from "@/hooks/useAuth";
import {
  ROLE_LABELS,
  ROLE_TONES,
  dashboardPathForRole,
  homePathForRole,
  isB2BUser,
  isB2CUser,
} from "@/lib/constants";
import {
  B2B_GUEST_NAV,
  B2B_WORKSPACE_NAV,
  HEADER_ROUTE_LINKS,
  LANDING_NAV,
  resolveNavHref,
} from "@/lib/marketing";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/store/auth";

/** Shared styling for a desktop header link (landing anchor or real route). */
const NAV_LINK_CLASS =
  "whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground xl:px-2.5 xl:text-sm";

/** Mobile drawer equivalent of `NAV_LINK_CLASS`. */
const MOBILE_LINK_CLASS =
  "block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

const HOME_MODE_SWITCHES = [
  { href: "/", label: "All", title: "Overview (B2C + B2B)", icon: LayoutGrid },
  { href: "/b2c", label: "B2C", title: "For Developers & Candidates (B2C)", icon: UserRound },
  { href: "/b2b", label: "B2B", title: "For Companies & Teams (B2B)", icon: Building2 },
] as const;

/**
 * Sticky marketing header.
 *
 * Guests can switch between the combined home (`/`), B2C (`/b2c`), and B2B (`/b2b`)
 * pages directly from the navbar. Signed-in B2C and B2B users are scoped strictly
 * to their respective home view and navigation.
 */
export function SiteHeader() {
  const user = useCurrentUser();
  const pathname = usePathname();
  const logout = useLogout();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout.mutate();
  };

  const b2cSignedIn = isB2CUser(user?.role);
  const b2bSignedIn = isB2BUser(user?.role);
  const homeHref = homePathForRole(user?.role);

  const primaryLinks = b2bSignedIn
    ? B2B_WORKSPACE_NAV
    : !user && pathname === "/b2b"
      ? B2B_GUEST_NAV
      : LANDING_NAV;

  const showSecondaryTeamLinks = !b2cSignedIn && !b2bSignedIn && pathname !== "/b2c";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-200",
        scrolled
          ? "border-border/80 bg-background/85 backdrop-blur-xl shadow-sm"
          : "border-border/40 bg-background/60 backdrop-blur-md",
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 shrink-0">
          <BrandLogo href={homeHref} />

          {/* Guest Home Switcher (All / B2C / B2B) */}
          {!user ? (
            <div
              role="navigation"
              aria-label="Home page audience switcher"
              className="hidden sm:inline-flex items-center rounded-full border border-border/80 bg-muted/70 p-0.5 shadow-inner"
            >
              {HOME_MODE_SWITCHES.map((mode) => {
                const Icon = mode.icon;
                const active = pathname === mode.href;
                return (
                  <Link
                    key={mode.href}
                    href={mode.href}
                    title={mode.title}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all",
                      active
                        ? "bg-primary-600 text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="size-3 shrink-0" />
                    <span>{mode.label}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <Link
              href={homeHref}
              className={cn(
                "hidden sm:inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider transition-colors",
                b2bSignedIn
                  ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 hover:bg-indigo-500/15 dark:text-indigo-300"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300",
              )}
              title={b2bSignedIn ? "B2B Home" : "B2C Home"}
            >
              {b2bSignedIn ? <Building2 className="size-3" /> : <UserRound className="size-3" />}
              <span>{b2bSignedIn ? "B2B Home" : "B2C Home"}</span>
            </Link>
          )}
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={resolveNavHref(link.href, pathname, homeHref)}
              className={cn(
                NAV_LINK_CLASS,
                pathname === link.href && "bg-muted text-foreground",
                link.badge && "inline-flex items-center gap-1.5",
              )}
            >
              <span>{link.label}</span>
              {link.badge && (
                <span className="rounded bg-primary-500/15 px-1.5 py-0.2 text-[10px] font-bold text-primary-600 dark:text-primary-400">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          {showSecondaryTeamLinks && (
            <>
              <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
              {HEADER_ROUTE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={resolveNavHref(link.href, pathname, homeHref)}
                  className={cn(NAV_LINK_CLASS, "inline-flex items-center gap-1.5")}
                >
                  {link.label}
                  {link.badge && (
                    <span className="rounded bg-primary-500/15 px-1.5 py-0.2 text-[10px] font-bold text-primary-600 dark:text-primary-400">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle className="hidden sm:inline-flex" />
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Badge tone={ROLE_TONES[user.role]} size="sm" className="hidden xl:inline-flex">
                {ROLE_LABELS[user.role]}
              </Badge>
              <Button asChild size="sm">
                <Link href={dashboardPathForRole(user.role)}>
                  <LayoutDashboard />
                  Dashboard
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                disabled={logout.isPending}
              >
                <LogOut />
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link href={pathname === "/b2b" ? "/register/company" : "/register"}>
                  Get started
                  <ArrowRight />
                </Link>
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="iconSm"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-card lg:hidden">
          <div className="container space-y-1 py-4">
            {/* Mobile Home Switcher */}
            {!user ? (
              <div className="mb-3 rounded-xl border border-border bg-muted/40 p-2">
                <p className="px-1.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Switch Home View
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {HOME_MODE_SWITCHES.map((mode) => {
                    const Icon = mode.icon;
                    const active = pathname === mode.href;
                    return (
                      <Link
                        key={mode.href}
                        href={mode.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all",
                          active
                            ? "bg-primary-600 text-white shadow-sm"
                            : "bg-card text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <Icon className="size-3.5" />
                        <span>{mode.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : (
              <Link
                href={homeHref}
                onClick={() => setOpen(false)}
                className={cn(
                  MOBILE_LINK_CLASS,
                  "flex items-center justify-between font-semibold text-foreground",
                )}
              >
                <span>{b2bSignedIn ? "B2B Home" : "B2C Home"}</span>
                <Badge tone={b2bSignedIn ? "indigo" : "green"} size="sm">
                  {b2bSignedIn ? "B2B" : "B2C"}
                </Badge>
              </Link>
            )}

            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={resolveNavHref(link.href, pathname, homeHref)}
                onClick={() => setOpen(false)}
                className={MOBILE_LINK_CLASS}
              >
                <div className="flex items-center justify-between">
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded bg-primary-500/15 px-1.5 py-0.5 text-[10px] font-bold text-primary-600 dark:text-primary-400">
                      {link.badge}
                    </span>
                  )}
                </div>
              </Link>
            ))}

            {showSecondaryTeamLinks && (
              <>
                <div className="my-2 h-px bg-border" role="presentation" />
                {HEADER_ROUTE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={resolveNavHref(link.href, pathname, homeHref)}
                    onClick={() => setOpen(false)}
                    className={MOBILE_LINK_CLASS}
                  >
                    <div className="flex items-center justify-between">
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="rounded bg-primary-500/15 px-1.5 py-0.5 text-[10px] font-bold text-primary-600 dark:text-primary-400">
                          {link.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </>
            )}

            {user && (
              <div className="pt-3">
                <Badge tone={ROLE_TONES[user.role]} size="sm">
                  {ROLE_LABELS[user.role]}
                </Badge>
              </div>
            )}
            <div className="flex items-center gap-2 pt-3">
              {user ? (
                <>
                  <Button asChild className="flex-1">
                    <Link href={dashboardPathForRole(user.role)}>Go to dashboard</Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleLogout}
                    disabled={logout.isPending}
                  >
                    <LogOut />
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="outline" className="flex-1">
                    <Link href="/login">Sign in</Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link href={pathname === "/b2b" ? "/register/company" : "/register"}>
                      Get started
                    </Link>
                  </Button>
                </>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
