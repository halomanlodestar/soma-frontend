/** @format */

import { PageHeader, PageBody } from "@/components/common/PageLayout";
import { Skeleton } from "@/components/ui/skeleton";

export function NotificationsSkeleton() {
  return (
    <main className="site-page">
      <PageHeader
        eyebrow="Your activity"
        title="Notifications"
        description="Keep up with the conversations and recognition around your work."
      />
      <PageBody className="flex max-w-3xl flex-col gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton className="h-28 w-full" key={index} />
        ))}
      </PageBody>
    </main>
  );
}
