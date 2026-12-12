"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  Code2,
  FileText,
  LayoutDashboard,
  UserPlus,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { dashboardPathForRole } from "@/lib/constants";
import { useCurrentUser } from "@/store/auth";

export function B2CHeroCtas() {
  const user = useCurrentUser();

  return (
    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
      <Button asChild size="lg" className="shadow-pop group w-full sm:w-auto">
        <Link href="/practice">
          <Code2 className="size-4" />
          Start Practicing Free
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>

      <Button
        asChild
        size="lg"
        variant="outline"
        className="w-full sm:w-auto border-border/80 bg-card/70 backdrop-blur-sm hover:border-primary-500/40"
      >
        <Link href="/resume-builder">
          <FileText className="size-4 text-primary-500" />
          Build ATS Resume
          <Badge tone="green" size="sm" className="ml-1 py-0 px-1.5 text-[10px]">
            Guest Mode
          </Badge>
        </Link>
      </Button>

      <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
        <Link href={user ? dashboardPathForRole(user.role) : "/jobs"}>
          {user ? <LayoutDashboard className="size-4" /> : <Briefcase className="size-4" />}
          {user ? "My Dashboard" : "Browse Job Openings"}
        </Link>
      </Button>
    </div>
  );
}

export function B2CFinalCtas() {
  const user = useCurrentUser();

  return (
    <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
      <Button asChild size="lg" variant="secondary" className="shadow-lg group">
        <Link href={user ? "/practice" : "/register/candidate"}>
          {user ? "Open Practice Arena" : "Create Free Developer Account"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
      >
        <Link href={user ? dashboardPathForRole(user.role) : "/resume-builder"}>
          {user ? "Go to Candidate Dashboard" : "Try ATS Resume Builder"}
        </Link>
      </Button>
    </div>
  );
}

export function B2BHeroCtas() {
  const user = useCurrentUser();

  if (user) {
    return (
      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
        <Button asChild size="lg" className="shadow-pop group w-full sm:w-auto">
          <Link href={dashboardPathForRole(user.role)}>
            <LayoutDashboard className="size-4" />
            Open Hiring Dashboard
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="w-full sm:w-auto border-border/80 bg-card/70 backdrop-blur-sm hover:border-primary-500/40"
        >
          <Link href="/recruiter/assessments">
            <ClipboardList className="size-4 text-primary-500" />
            Manage Assessments
          </Link>
        </Button>

        <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
          <Link href="/recruiter/interviews">
            <Video className="size-4" />
            AI Video Interviews
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
      <Button asChild size="lg" className="shadow-pop group w-full sm:w-auto">
        <Link href="/register/company">
          <Building2 className="size-4" />
          Create Company Workspace
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>

      <Button
        asChild
        size="lg"
        variant="outline"
        className="w-full sm:w-auto border-border/80 bg-card/70 backdrop-blur-sm hover:border-primary-500/40"
      >
        <Link href="/register/recruiter">
          <UserPlus className="size-4 text-primary-500" />
          Join with Team Code
        </Link>
      </Button>

      <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
        <Link href="/login">Sign In to Workspace</Link>
      </Button>
    </div>
  );
}

export function B2BFinalCtas() {
  const user = useCurrentUser();

  return (
    <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
      <Button asChild size="lg" variant="secondary" className="shadow-lg group">
        <Link href={user ? dashboardPathForRole(user.role) : "/register/company"}>
          {user ? "Open Hiring Dashboard" : "Create Company Workspace"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
      >
        <Link href={user ? "/recruiter/assessments" : "/register/recruiter"}>
          {user ? "Manage Assessments" : "Join Existing Team"}
        </Link>
      </Button>
    </div>
  );
}
