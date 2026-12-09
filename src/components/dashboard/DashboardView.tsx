"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AppNavbar } from "@/components/dashboard/AppNavbar";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import {
  buildMockWebsiteContent,
  deleteProject,
  getProjectsSnapshot,
  getServerProjectsSnapshot,
  SAMPLE_PROJECTS,
  subscribeToProjects,
  syncProjectsFromApi,
  upsertLocalProject,
} from "@/components/dashboard/project-store";
import {
  CATEGORY_META_LIST,
  type BusinessCategory,
  type Theme,
} from "@/components/dashboard/types";
import { WebsitePreviewCanvas } from "@/components/editor/WebsitePreviewCanvas";
import { MOCK_THEMES } from "@/components/themes/theme-catalog";
import { ThemeGallery } from "@/components/themes/ThemeGallery";

const subscribeHydration = () => () => {};

export function DashboardView() {
  const router = useRouter();
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const projects = useSyncExternalStore(
    subscribeToProjects,
    getProjectsSnapshot,
    getServerProjectsSnapshot
  );
  const [activeTab, setActiveTab] = useState<"projects" | "themes">("projects");
  const [previewTheme, setPreviewTheme] = useState<Theme | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    BusinessCategory | "all"
  >("all");

  useEffect(() => {
    void syncProjectsFromApi();
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const projectCategory =
        project.businessCategory ?? project.businessInfo.category ?? "agency";
      const matchesCategory =
        selectedCategory === "all" || projectCategory === selectedCategory;
      const matchesSearch =
        !query ||
        project.projectName.toLowerCase().includes(query) ||
        project.businessInfo.businessName.toLowerCase().includes(query) ||
        project.websiteContent.tagline.toLowerCase().includes(query) ||
        project.businessInfo.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [projects, searchQuery, selectedCategory]);

  const handleDelete = (id: string) => {
    void deleteProject(id);
  };

  const handleRestoreSamples = () => {
    for (const sample of SAMPLE_PROJECTS) {
      upsertLocalProject(sample);
    }
  };

  const categoryCounts = useMemo(() => {
    return {
      restaurant: projects.filter(
        (p) => (p.businessCategory ?? p.businessInfo.category) === "restaurant"
      ).length,
      healthcare: projects.filter(
        (p) => (p.businessCategory ?? p.businessInfo.category) === "healthcare"
      ).length,
      agency: projects.filter(
        (p) => (p.businessCategory ?? p.businessInfo.category) === "agency"
      ).length,
    };
  }, [projects]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <AppNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                AI Website Builder SaaS
              </span>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Build & manage business websites in minutes
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Enter your business details, let AI craft structured website
                copy, switch freely between curated themes, and fine-tune your
                text before saving.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/create-website"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Create New Website
              </Link>
              <Link
                href="/preview"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Open Editor
              </Link>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                Saved Projects
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {hydrated ? projects.length : "—"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                Curated Themes
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {MOCK_THEMES.length}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                MVP Categories
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {CATEGORY_META_LIST.length}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                Category Breakdown
              </p>
              <p className="mt-1 text-xs font-semibold leading-5 text-slate-700">
                {hydrated
                  ? `${categoryCounts.restaurant} Restaurant · ${categoryCounts.healthcare} Health · ${categoryCounts.agency} Agency`
                  : "Loading..."}
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Section Tabs: Projects vs Theme Gallery */}
        <section className="mt-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === "projects"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                My Projects ({hydrated ? projects.length : 0})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("themes")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === "themes"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Theme Gallery ({MOCK_THEMES.length})
              </button>
            </div>
            {activeTab === "themes" && (
              <p className="text-xs text-slate-500">
                Click any theme to preview its full layout before creating a
                website.
              </p>
            )}
          </div>

          {activeTab === "themes" ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <ThemeGallery
                selectedThemeId={previewTheme?.id ?? ""}
                onSelectTheme={(theme) => setPreviewTheme(theme)}
              />
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedCategory === "all"
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    All Projects ({hydrated ? projects.length : 0})
                  </button>
                  {CATEGORY_META_LIST.map((category) => (
                    <button
                      key={category.value}
                      type="button"
                      onClick={() => setSelectedCategory(category.value)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedCategory === category.value
                          ? "bg-slate-900 text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {category.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects..."
                    aria-label="Search projects"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <svg
                    className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                    />
                  </svg>
                </div>
              </div>

              {/* Projects Grid */}
              {!hydrated ? (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
                    />
                  ))}
                </div>
              ) : filteredProjects.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <h2 className="text-base font-semibold text-slate-900">
                    No matching website projects
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {projects.length === 0
                      ? "Start by generating your first AI-powered website or restore the sample projects."
                      : "Try clearing your search filter or create a brand new website."}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/create-website"
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      Create New Website
                    </Link>
                    {projects.length === 0 && (
                      <button
                        type="button"
                        onClick={handleRestoreSamples}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Restore Sample Projects
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Live Theme Preview Modal */}
        {previewTheme && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${previewTheme.name} theme`}
          >
            <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {previewTheme.name} Theme Preview
                  </h3>
                  <p className="text-xs text-slate-600">
                    {previewTheme.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const id = previewTheme.id;
                      setPreviewTheme(null);
                      router.push(
                        `/create-website?themeId=${encodeURIComponent(id)}`
                      );
                    }}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Use This Theme →
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTheme(null)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Close
                  </button>
                </div>
              </div>
              <div className="overflow-y-auto bg-slate-100 p-4 sm:p-6">
                <WebsitePreviewCanvas
                  content={
                    SAMPLE_PROJECTS.find(
                      (p) =>
                        (p.businessCategory ?? p.businessInfo.category) ===
                        previewTheme.category
                    )?.websiteContent ??
                    buildMockWebsiteContent(
                      {
                        businessName: "Demo Business",
                        category: previewTheme.category,
                        description:
                          "Sample preview demonstrating how your structured business content maps cleanly into this theme.",
                      },
                      previewTheme.category
                    )
                  }
                  themeId={previewTheme.id}
                  device="desktop"
                />
              </div>
            </div>
          </div>
        )}

        {/* Workflow Guide Footer */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            How It Works
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-indigo-600">STEP 1</span>
              <h3 className="mt-1 text-sm font-semibold text-slate-900">
                Enter Business Details
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Add your business name, description, services, and contact info
                in a guided form.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-indigo-600">STEP 2</span>
              <h3 className="mt-1 text-sm font-semibold text-slate-900">
                AI Content & Theme Gallery
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Review structured AI copy and choose from 6 category-tailored
                themes without losing content.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-indigo-600">STEP 3</span>
              <h3 className="mt-1 text-sm font-semibold text-slate-900">
                Edit Text & Save Project
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Refine headlines, about copy, and services live in responsive
                desktop and mobile previews.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
