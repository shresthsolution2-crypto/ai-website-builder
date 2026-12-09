import type { Metadata } from "next";
import { Suspense } from "react";
import { CreateWebsiteWizard } from "@/components/forms/CreateWebsiteWizard";

export const metadata: Metadata = {
  title: "Create Website | SiteCraft AI",
  description:
    "Enter business details, generate structured website copy, and pick a theme.",
};

function CreateWebsiteFallback() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-14 animate-pulse rounded-xl bg-white" />
        <div className="h-[540px] animate-pulse rounded-2xl bg-white" />
      </div>
    </div>
  );
}

export default function CreateWebsitePage() {
  return (
    <Suspense fallback={<CreateWebsiteFallback />}>
      <CreateWebsiteWizard />
    </Suspense>
  );
}
