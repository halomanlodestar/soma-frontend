/** @format */

"use client";

import Image from "next/image";
import { Eye, Users } from "lucide-react";
import { toast } from "sonner";

import { useAuthPrompt } from "@/components/providers/AuthPromptProvider";
import { useSomaMembership } from "@/modules/soma/api/useSomaMembership";
import type { Soma } from "@/modules/soma/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface SomaHeaderProps {
  soma: Soma | null;
  isLoading: boolean;
}

export function SomaHeader({ soma, isLoading }: SomaHeaderProps) {
  if (isLoading || !soma) {
    return (
      <div className="border-b border-border">
        <Skeleton className="h-40 w-full rounded-none sm:h-52" />
        <div className="site-wrap">
          <div className="flex flex-col gap-5 py-7 sm:py-9">
            <Skeleton className="h-3 w-24" />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-5 w-44" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const formattedCreators = new Intl.NumberFormat("en-US", {
    notation: "compact",
  }).format(soma.memberCount);
  const formattedVisitors = new Intl.NumberFormat("en-US", {
    notation: "compact",
  }).format(soma.weeklyVisitorCount);

  return (
    <section className="border-b border-border bg-background">
      <div className="relative h-40 w-full overflow-hidden bg-muted sm:h-52">
        {soma.coverUrl && (
          <Image
            src={soma.coverUrl}
            alt={`${soma.name} cover`}
            fill
            className="object-cover object-center"
            priority
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent" />
      </div>

      <div className="site-wrap">
        <div className="flex flex-col gap-6 py-8 sm:py-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
              s/{soma.slug}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-medium tracking-[-0.04em] wrap-anywhere sm:text-4xl">
              {soma.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground wrap-anywhere">
              {soma.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Users className="size-4 text-primary" />
                {formattedCreators} creators
              </span>
              <span className="flex items-center gap-2">
                <Eye className="size-4 text-primary" />
                {formattedVisitors} visited this week
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <JoinSomaButton soma={soma} />
          </div>
        </div>
      </div>
    </section>
  );
}

const membershipLabels = {
  ACTIVE: "Joined",
  PENDING: "Request pending",
  SUSPENDED: "Suspended",
};

function JoinSomaButton({ soma }: { soma: Soma }) {
  const { isAuthenticated, requestAuth } = useAuthPrompt();
  const { status, loading, error, join, joining } = useSomaMembership(
    soma.id,
    isAuthenticated,
  );
  const statusLabel = status && status !== "LEFT" ? membershipLabels[status] : null;
  const inviteOnly = soma.membershipMode === "INVITE_ONLY";
  const requestOnly = soma.membershipMode === "REQUEST";

  const handleJoin = () =>
    requestAuth("join", () => {
      if (error) {
        toast.error("Unable to check your membership. Refresh and try again.");
        return;
      }
      void join().catch(() => toast.error("Unable to join this Soma. Please try again."));
    });

  let label = requestOnly ? "Request to join" : "Join Soma";
  if (isAuthenticated) {
    if (loading) label = "Checking membership…";
    else if (joining) label = requestOnly ? "Requesting…" : "Joining…";
    else if (statusLabel) label = statusLabel;
    else if (inviteOnly) label = "Invite only";
  }

  return (
    <Button
      className="px-5"
      disabled={isAuthenticated && (loading || joining || !!statusLabel || inviteOnly)}
      onClick={handleJoin}
    >
      {label}
    </Button>
  );
}
