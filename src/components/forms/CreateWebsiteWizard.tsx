"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AppNavbar } from "@/components/dashboard/AppNavbar";
import {
  createNewProjectFromGeneration,
  generateWebsiteContent,
  saveProject,
} from "@/components/dashboard/project-store";
import {
  getCategoryLabel,
  type BusinessCategory,
  type BusinessInfo,
  type CategorySource,
  type Theme,
  type ThemeId,
  type WebsiteContent,
} from "@/components/dashboard/types";
import { BusinessDetailsForm } from "@/components/forms/BusinessDetailsForm";
import {
  getThemesByCategory,
  MOCK_THEMES,
} from "@/components/themes/theme-catalog";
import { ThemeGallery } from "@/components/themes/ThemeGallery";

export function CreateWebsiteWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedThemeId = searchParams.get("themeId");
  const matchedTheme = requestedThemeId
    ? MOCK_THEMES.find((t) => t.id === requestedThemeId)
    : undefined;

  const [step, setStep] = useState<"details" | "theme">("details");
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(
    matchedTheme
      ? {
          businessName: "",
          category: matchedTheme.category,
          description: "",
        }
      : null
  );
  const [resolvedCategory, setResolvedCategory] = useState<BusinessCategory>(
    matchedTheme?.category ?? "restaurant"
  );
  const [categorySource, setCategorySource] = useState<CategorySource>("user");
  const [generatedContent, setGeneratedContent] =
    useState<WebsiteContent | null>(null);
  const [generationSource, setGenerationSource] = useState<"api" | "mock">(
    "mock"
  );
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>(
    matchedTheme?.id ?? "restaurant-bistro"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleGenerateContent = async (info: BusinessInfo) => {
    setIsGenerating(true);
    try {
      const result = await generateWebsiteContent(info);
      setBusinessInfo(info);
      setResolvedCategory(result.category);
      setCategorySource(result.categorySource);
      setGeneratedContent(result.content);
      setGenerationSource(result.source);

      const categoryThemes = getThemesByCategory(result.category);
      const keepRequested =
        matchedTheme && matchedTheme.category === result.category;
      if (keepRequested && matchedTheme) {
        setSelectedThemeId(matchedTheme.id);
      } else if (categoryThemes[0]) {
        setSelectedThemeId(categoryThemes[0].id);
      }
      setStep("theme");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectTheme = (theme: Theme) => {
    setSelectedThemeId(theme.id);
  };

  const handleLaunchPreview = async () => {
    if (!businessInfo || !generatedContent) return;
    setIsSaving(true);
    try {
      const project = createNewProjectFromGeneration(
        businessInfo,
        generatedContent,
        resolvedCategory,
        selectedThemeId
      );
      const { project: saved } = await saveProject(project, { isNew: true });
      router.push(`/preview?projectId=${encodeURIComponent(saved.id)}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AppNavbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stepper Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create Your Website
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Provide business details, review AI-generated content, and select
              a theme.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep("details")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                step === "details"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              1. Business Details
            </button>
            <span className="text-slate-400">→</span>
            <button
              type="button"
              disabled={!generatedContent}
              onClick={() => generatedContent && setStep("theme")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                step === "theme"
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-500 disabled:opacity-50"
              }`}
            >
              2. Content & Theme
            </button>
          </div>
        </div>

        {step === "details" ? (
          <BusinessDetailsForm
            initialValue={businessInfo ?? undefined}
            isGenerating={isGenerating}
            onSubmit={handleGenerateContent}
          />
        ) : (
          generatedContent &&
          businessInfo && (
            <div className="space-y-8">
              {/* Generated Content Summary */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        Content Generated (
                        {generationSource === "api" ? "Live AI" : "Mock AI"})
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        Category: {getCategoryLabel(resolvedCategory)} (
                        {categorySource === "ai" ? "AI Detected" : "Selected"})
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-slate-900">
                      {generatedContent.businessName}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {generatedContent.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="w-fit rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    ← Edit Business Info
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Generated Hero · CTA: {generatedContent.ctaText}
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {generatedContent.heroTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {generatedContent.heroDescription}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      About & Services ({generatedContent.services.length})
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {generatedContent.about}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {generatedContent.services.map((svc, idx) => (
                        <span
                          key={`${svc.title}-${idx}`}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {svc.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Theme Gallery Selection */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <ThemeGallery
                  selectedThemeId={selectedThemeId}
                  onSelectTheme={handleSelectTheme}
                  recommendedCategory={resolvedCategory}
                  previewBusinessName={generatedContent.businessName}
                  previewTagline={generatedContent.tagline}
                />

                <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    You can also edit every text field and switch themes inside
                    the live preview editor.
                  </p>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleLaunchPreview}
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {isSaving
                      ? "Opening Preview..."
                      : "Preview & Edit Website →"}
                  </button>
                </div>
              </section>
            </div>
          )
        )}
      </main>
    </div>
  );
}
