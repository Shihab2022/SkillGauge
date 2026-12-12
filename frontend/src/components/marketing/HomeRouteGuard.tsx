"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { homePathForRole, isB2BUser, isB2CUser } from "@/lib/constants";
import { useAuthStore } from "@/store/auth";

export type HomePageMode = "overview" | "b2c" | "b2b";

/**
 * Enforces role-based home page visibility:
 * - Guest (not signed in): can view `overview` (/), `b2c` (/b2c), or `b2b` (/b2b).
 * - Signed-in B2C user (`CANDIDATE`): only allowed on `/b2c`. Visiting `/` or `/b2b` redirects to `/b2c`.
 * - Signed-in B2B user (`RECRUITER`, `COMPANY`, `ADMIN`): only allowed on `/b2b`. Visiting `/` or `/b2c` redirects to `/b2b`.
 */
export function HomeRouteGuard({
  mode,
  children,
}: {
  mode: HomePageMode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, hydrated } = useAuthStore((s) => ({
    user: s.user,
    hydrated: s.hydrated,
  }));

  const isDisallowed =
    hydrated &&
    user !== null &&
    ((mode === "overview") ||
      (mode === "b2c" && isB2BUser(user.role)) ||
      (mode === "b2b" && isB2CUser(user.role)));

  useEffect(() => {
    if (!isDisallowed || !user) return;
    router.replace(homePathForRole(user.role));
  }, [isDisallowed, user, router]);

  if (isDisallowed) {
    return null;
  }

  return <>{children}</>;
}

export default HomeRouteGuard;
