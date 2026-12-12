"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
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
  LANDING_AUTH_NAV,
  LANDING_PUBLIC_NAV,
  resolveNavHref,
} from "@/lib/marketing";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/store/auth";

/** Shared styling for a desktop header link (landing anchor or real route). */
const NAV_LINK_CLASS =
  "whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

/** Mobile drawer equivalent of `NAV_LINK_CLASS`. */
const MOBILE_LINK_CLASS =
  "block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

const HOME_MODE_SWITCHES = [
  {
    href: "/",
    shortLabel: "Overview",
    label: "Overview (All)",
    description: "Combined B2C & B2B platform",
    icon: LayoutGrid,
  },
  {
    href: "/b2c",
    shortLabel: "B2C",
    label: "For Developers (B2C)",
    description: "Practice, compiler & ATS resume",
    icon: UserRound,
  },
  {
    href: "/b2b",
    shortLabel: "B2B",
    label: "For Teams (B2B)",
    description: "Assessments & AI video interviews",
    icon: Building2,
  },
] as const;

/**
 * Sticky marketing header.
 *
 * Guests can switch between Overview (`/`), B2C (`/b2c`), and B2B (`/b2b`)
 * via a navbar dropdown. Signed-in B2C and B2B users see only their allowed
 * home view and authenticated tabs.
 */
export function SiteHeader() {
  const user = useCurrentUser();
  const pathname = usePathname();
  const logout = useLogout();
  const [open, setOpen] = useState(false);
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const [mobileModeOpen, setMobileModeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!modeMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModeMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModeMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modeMenuOpen]);

  useEffect(() => {
    setModeMenuOpen(false);
    setMobileModeOpen(false);
    setOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout.mutate();
  };

  const b2cSignedIn = isB2CUser(user?.role);
  const b2bSignedIn = isB2BUser(user?.role);
  const homeHref = homePathForRole(user?.role);

  const primaryLinks = b2bSignedIn
    ? B2B_WORKSPACE_NAV
    : b2cSignedIn
      ? LANDING_AUTH_NAV
      : pathname === "/b2b"
        ? B2B_GUEST_NAV
        : LANDING_PUBLIC_NAV;

  const showSecondaryTeamLinks = !b2cSignedIn && !b2bSignedIn && pathname !== "/b2c";

  const activeMode =
    HOME_MODE_SWITCHES.find((m) => m.href === pathname) ?? HOME_MODE_SWITCHES[0];
  const ActiveModeIcon = activeMode.icon;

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

          {/* Guest Home Switcher Dropdown (Overview / B2C / B2B) */}
          {!user ? (
            <div ref={dropdownRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={modeMenuOpen}
                onClick={() => setModeMenuOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                  modeMenuOpen
                    ? "border-primary-500/60 bg-primary-500/10 text-primary-700 dark:text-primary-300"
                    : "border-border/80 bg-muted/60 text-foreground hover:border-primary-500/40 hover:bg-muted",
                )}
              >
                <ActiveModeIcon className="size-3.5 text-primary-600 dark:text-primary-400" />
                <span>{activeMode.shortLabel}</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-muted-foreground transition-transform duration-150",
                    modeMenuOpen && "rotate-180",
                  )}
                />
              </button>

              {modeMenuOpen && (
                <div
                  role="menu"
                  aria-label="Select home view"
                  className="absolute left-0 mt-2 w-64 origin-top-left rounded-2xl border border-border bg-popover p-1.5 shadow-pop animate-scale-in"
                >
                  <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Switch Home View
                  </p>
                  {HOME_MODE_SWITCHES.map((mode) => {
                    const Icon = mode.icon;
                    const selected = pathname === mode.href;
                    return (
                      <Link
                        key={mode.href}
                        href={mode.href}
                        role="menuitem"
                        onClick={() => setModeMenuOpen(false)}
                        className={cn(
                          "flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors",
                          selected
                            ? "bg-primary-500/10 text-primary-700 dark:text-primary-300"
                            : "text-foreground hover:bg-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg",
                            selected
                              ? "bg-primary-600 text-white"
                              : "bg-primary-500/10 text-primary-600 dark:text-primary-400",
                          )}
                        >
                          <Icon className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold leading-tight">
                            {mode.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            {mode.description}
                          </span>
                        </span>
                        {selected && (
                          <Check className="mt-1 size-3.5 shrink-0 text-primary-600 dark:text-primary-400" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <Link
              href={homeHref}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-700 transition-colors hover:bg-primary-500/15 dark:text-primary-300"
              title={b2bSignedIn ? "B2B Home" : "B2C Home"}
            >
              {b2bSignedIn ? <Building2 className="size-3" /> : <UserRound className="size-3" />}
              <span>{b2bSignedIn ? "B2B Home" : "B2C Home"}</span>
            </Link>
          )}
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <Link
            href={homeHref}
            className={cn(
              NAV_LINK_CLASS,
              pathname === homeHref && "bg-primary-500/10 text-primary-700 dark:text-primary-300",
            )}
          >
            Home
          </Link>
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={resolveNavHref(link.href, pathname, homeHref)}
              className={cn(
                NAV_LINK_CLASS,
                pathname === link.href && "bg-primary-500/10 text-primary-700 dark:text-primary-300",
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
            {/* Mobile Home Switcher Dropdown */}
            {!user ? (
              <div className="mb-3 rounded-xl border border-border bg-muted/40 p-2">
                <button
                  type="button"
                  onClick={() => setMobileModeOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <ActiveModeIcon className="size-3.5 text-primary-600 dark:text-primary-400" />
                    <span>Home View: {activeMode.label}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-4 text-muted-foreground transition-transform",
                      mobileModeOpen && "rotate-180",
                    )}
                  />
                </button>
                {mobileModeOpen && (
                  <div className="mt-1.5 space-y-1 border-t border-border/70 pt-1.5">
                    {HOME_MODE_SWITCHES.map((mode) => {
                      const Icon = mode.icon;
                      const active = pathname === mode.href;
                      return (
                        <Link
                          key={mode.href}
                          href={mode.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-all",
                            active
                              ? "bg-primary-600 text-white shadow-sm"
                              : "bg-card text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="size-3.5" />
                            <span>{mode.label}</span>
                          </span>
                          {active && <Check className="size-3.5" />}
                        </Link>
                      );
                    })}
                  </div>
                )}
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
                <Badge tone="indigo" size="sm">
                  {b2bSignedIn ? "B2B" : "B2C"}
                </Badge>
              </Link>
            )}

            <Link
              href={homeHref}
              onClick={() => setOpen(false)}
              className={cn(
                MOBILE_LINK_CLASS,
                pathname === homeHref && "bg-primary-500/10 text-primary-700 dark:text-primary-300",
              )}
            >
              Home
            </Link>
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
