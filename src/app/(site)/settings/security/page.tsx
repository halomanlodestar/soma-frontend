/** @format */

"use client";

import { BackLink, PageBody, PageHeader } from "@/components/common/PageLayout";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Laptop, LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useAccountSessions } from "@/modules/user/api/useAccountSessions";

export default function SecuritySettingsPage() {
  const {
    sessions,
    isLoading,
    error,
    revokeSession,
    revokeAllSessions,
    isRevokingSession,
    isRevokingAll,
  } = useAccountSessions();
  const [sessionToRevoke, setSessionToRevoke] = useState<string | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  const handleRevoke = async () => {
    if (!sessionToRevoke) return;
    try {
      await revokeSession(sessionToRevoke);
      toast.success("Session signed out.");
      setSessionToRevoke(null);
    } catch (reason) {
      toast.error(
        reason instanceof Error ? reason.message : "We could not sign out that session.",
      );
    }
  };
  const handleRevokeAll = async () => {
    try {
      await revokeAllSessions();
      toast.success("All sessions have been signed out.");
      setConfirmAll(false);
    } catch {
      toast.error("We could not sign out all sessions.");
    }
  };

  return (
    <main className="site-page">
      <PageHeader
        eyebrow="Account & security"
        title="Active sessions"
        description="Review the devices that are signed in to your account."
        action={<BackLink href="/settings">Settings</BackLink>}
      />
      <PageBody className="max-w-3xl">
        <section className="min-w-0" aria-label="Active sessions">
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className="h-20 w-full" />
              ))}
            </div>
          ) : error ? (
            <p className="border-b border-border pb-8 text-sm leading-6 text-muted-foreground">
              We could not load your active sessions. Please try again.
            </p>
          ) : sessions.length === 0 ? (
            <p className="border-b border-border pb-8 text-sm leading-6 text-muted-foreground">
              There are no active sessions to show.
            </p>
          ) : (
            <div className="divide-y divide-border border-b border-border">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex min-w-0 flex-col gap-4 py-5 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <Laptop
                      className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="wrap-anywhere font-medium text-foreground">
                        {session.deviceName || session.clientType}
                      </p>
                      <p className="mt-1 truncate text-sm text-muted-foreground">
                        {session.userAgent || "Unknown browser"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Last used{" "}
                        {formatDistanceToNow(new Date(session.lastUsedAt), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSessionToRevoke(session.id)}
                    disabled={isRevokingSession}
                  >
                    <LogOut data-icon="inline-start" />
                    Sign out
                  </Button>
                </div>
              ))}
            </div>
          )}
          {sessions.length > 1 && (
            <Button
              variant="destructive"
              className="mt-8"
              onClick={() => setConfirmAll(true)}
              disabled={isRevokingAll}
            >
              <LogOut data-icon="inline-start" />
              Sign out of all sessions
            </Button>
          )}
        </section>
        <Dialog
          open={Boolean(sessionToRevoke)}
          onOpenChange={(open) => !open && setSessionToRevoke(null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sign out this session?</DialogTitle>
              <DialogDescription>
                This device will need to sign in again to access your account.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSessionToRevoke(null)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleRevoke}
                disabled={isRevokingSession}
              >
                Sign out
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog open={confirmAll} onOpenChange={setConfirmAll}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sign out everywhere?</DialogTitle>
              <DialogDescription>
                You will need to sign in again on every device, including this one.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setConfirmAll(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleRevokeAll} disabled={isRevokingAll}>
                Sign out everywhere
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageBody>
    </main>
  );
}
