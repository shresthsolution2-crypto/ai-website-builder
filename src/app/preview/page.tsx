import type { Metadata } from "next";
import { Suspense } from "react";
import { WebsiteEditorWorkspace } from "@/components/editor/WebsiteEditorWorkspace";

export const metadata: Metadata = {
  title: "Website Preview & Editor | SiteCraft AI",
  description:
    "Preview your generated website, switch themes, and edit content live.",
};

function PreviewLoadingFallback() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-14 animate-pulse rounded-xl bg-white" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-[520px] animate-pulse rounded-2xl bg-white lg:col-span-4" />
          <div className="h-[520px] animate-pulse rounded-2xl bg-white lg:col-span-8" />
        </div>
      </div>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<PreviewLoadingFallback />}>
      <WebsiteEditorWorkspace />
    </Suspense>
  );
}
