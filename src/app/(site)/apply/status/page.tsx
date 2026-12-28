import { PageBody, PageHeader } from "@/components/common/PageLayout";
import type { Metadata } from "next";

import { CreatorApplicationStatus } from "@/modules/application/components/CreatorApplicationStatus";

export const metadata: Metadata = {
  title: "Application status",
  robots: { index: false, follow: false },
};

export default function ApplicationStatusPage() {
  return (
    <main className="site-page">
      <PageHeader
        eyebrow="Creator application"
        title="Your applications"
        description="A clear record of where each application stands, and any note a reviewer has left for you."
      />
      <PageBody className="max-w-3xl">
        <CreatorApplicationStatus />
      </PageBody>
    </main>
  );
}
