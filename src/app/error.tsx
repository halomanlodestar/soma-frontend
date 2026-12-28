"use client";

import { PageHeader } from "@/components/common/PageLayout";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="site-page">
      <PageHeader
        eyebrow="Something went wrong"
        title="That page could not be reached."
        description="Try again in a moment. If the problem continues, let us know so we can look into it."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Button onClick={reset}><RefreshCw data-icon="inline-start" />Try again</Button>
          <Button variant="outline" asChild><Link href="/contact">Contact support</Link></Button>
        </div>
      </PageHeader>
    </main>
  );
}
