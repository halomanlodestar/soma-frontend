import { PageHeader, PageBody } from "@/components/common/PageLayout";
import type { Metadata } from "next";

import { CreatorApplicationForm } from "@/modules/application/components/CreatorApplicationForm";

export const metadata: Metadata = {
  title: "Apply for creatorship",
  robots: { index: false, follow: false },
};

export default function ApplyPage() {
  return (
    <main className="site-page">
      <PageHeader eyebrow="Creatorship" title="Creator application" />
      <PageBody className="site-form max-w-2xl">
        <CreatorApplicationForm />
      </PageBody>
    </main>
  );
}
