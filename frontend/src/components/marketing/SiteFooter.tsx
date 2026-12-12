"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { BrandMark } from "@/components/brand/Logo";
import { APP_NAME, homePathForRole, isB2BUser, isB2CUser } from "@/lib/constants";
import {
  B2B_FOOTER_GROUPS,
  B2C_FOOTER_GROUPS,
  LANDING_FOOTER_GROUPS,
  resolveNavHref,
} from "@/lib/marketing";
import { REPO_URL } from "@/lib/env";
import { useCurrentUser } from "@/store/auth";

/**
 * Marketing footer: brand blurb, anchor link groups and the legal strip.
 *
 * Adapts to the active audience (`/b2c`, `/b2b`, or combined `/`) and strictly
 * scopes footer navigation when a B2C or B2B user is signed in.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const user = useCurrentUser();
  const homeHref = homePathForRole(user?.role);

  const groups = isB2CUser(user?.role)
    ? B2C_FOOTER_GROUPS
    : isB2BUser(user?.role)
      ? B2B_FOOTER_GROUPS
      : pathname === "/b2c"
        ? B2C_FOOTER_GROUPS
        : pathname === "/b2b"
          ? B2B_FOOTER_GROUPS
          : LANDING_FOOTER_GROUPS;

  const blurb =
    groups === B2C_FOOTER_GROUPS
      ? "Practice coding, run 10 languages in-browser, build 0–100 ATS resumes, and earn verified tech certifications."
      : groups === B2B_FOOTER_GROUPS
        ? "Author multi-format technical assessments, run proctored AI video interviews, and hire verified engineering talent."
        : "Practice coding, build ATS resumes, earn tech certifications, and hire verified engineering talent in one place.";

  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Link href={homeHref} className="inline-flex items-center gap-2.5">
              <BrandMark />
              <span className="text-base font-semibold tracking-tight text-foreground">
                {APP_NAME}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {blurb}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>All Systems Operational</span>
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link
                      href={resolveNavHref(link.href, pathname, homeHref)}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {year} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Assessment API v1</span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Github className="size-3.5" />
              Source
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
