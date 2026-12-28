/** @format */

import type { Metadata } from "next";

import { CreatorApplicationReviewQueue } from "@/modules/application/components/CreatorApplicationReviewQueue";

export const metadata: Metadata = {
  title: "Creator review",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="site-page">
      <CreatorApplicationReviewQueue />
    </main>
  );
}
