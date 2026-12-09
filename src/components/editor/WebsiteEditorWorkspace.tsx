"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppNavbar } from "@/components/dashboard/AppNavbar";
import {
  listProjects,
  loadProjectById,
  SAMPLE_PROJECTS,
  saveProject,
  syncProjectsFromApi,
} from "@/components/dashboard/project-store";
import type {
  Theme,
  WebsiteContent,
  WebsiteProject,
} from "@/components/dashboard/types";
import { ContentEditorPanel } from "@/components/editor/ContentEditorPanel";
import {
  type PreviewDevice,
  WebsitePreviewCanvas,
} from "@/components/editor/WebsitePreviewCanvas";
import { getThemeById } from "@/components/themes/theme-catalog";
import { ThemeGallery } from "@/components/themes/ThemeGallery";

export function WebsiteEditorWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedProjectId = searchParams.get("projectId");
  const urlPanel =
    searchParams.get("panel") === "themes" ? "themes" : "content";
  const urlPanelKey = `${requestedProjectId ?? ""}:${urlPanel}`;

  const [projects, setProjects] = useState<WebsiteProject[]>([]);
  const [savedSnapshot, setSavedSnapshot] = useState<WebsiteProject | null>(
    null
  );
  const [draftProject, setDraftProject] = useState<WebsiteProject | null>(null);
  const [panelOverride, setPanelOverride] = useState<{
    key: string;
    panel: "content" | "themes";
  } | null>(null);
  const activePanel =
    panelOverride?.key === urlPanelKey ? panelOverride.panel : urlPanel;
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [resetRevision, setResetRevision] = useState(0);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      setIsLoading(true);
      const synced = await syncProjectsFromApi();
      const localList = synced.projects;
      const targetId =
        requestedProjectId || localList[0]?.id || SAMPLE_PROJECTS[0].id;

      const { project } = await loadProjectById(targetId);
      if (!active) return;

      const resolvedProject =
        project ?? localList[0] ?? SAMPLE_PROJECTS[0];
      setProjects(listProjects());
      setSavedSnapshot(resolvedProject);
      setDraftProject(resolvedProject);
      setIsLoading(false);
    }

    hydrate();
    return () => {
      active = false;
    };
  }, [requestedProjectId]);

  const hasUnsavedChanges = useMemo(() => {
    if (!savedSnapshot || !draftProject) return false;
    return (
      savedSnapshot.selectedThemeId !== draftProject.selectedThemeId ||
      JSON.stringify(savedSnapshot.websiteContent) !==
        JSON.stringify(draftProject.websiteContent)
    );
  }, [savedSnapshot, draftProject]);

  const activeTheme = useMemo(() => {
    return getThemeById(draftProject?.selectedThemeId);
  }, [draftProject?.selectedThemeId]);

  const handleContentChange = (nextContent: WebsiteContent) => {
    if (!draftProject) return;
    setSaveMessage(null);
    setDraftProject({
      ...draftProject,
      projectName: nextContent.businessName.trim() || draftProject.projectName,
      websiteContent: nextContent,
    });
  };

  const handleThemeSelect = (theme: Theme) => {
    if (!draftProject) return;
    setSaveMessage(null);
    // Preserve all websiteContent edits while changing only selectedThemeId
    setDraftProject({
      ...draftProject,
      selectedThemeId: theme.id,
    });
  };

  const handleReset = () => {
    if (!savedSnapshot) return;
    setDraftProject(savedSnapshot);
    setResetRevision((prev) => prev + 1);
    setSaveMessage("Reverted unsaved changes.");
  };

  const handleSave = async () => {
    if (!draftProject) return;
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const { project: saved, source } = await saveProject(draftProject);
      setSavedSnapshot(saved);
      setDraftProject(saved);
      setProjects(listProjects());
      setSaveMessage(
        source === "api"
          ? "Saved to project database."
          : "Saved locally (ready for backend sync)."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleSwitchProject = (nextId: string) => {
    router.push(`/preview?projectId=${encodeURIComponent(nextId)}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <AppNavbar />

      {/* Editor Toolbar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Dashboard
            </Link>

            {projects.length > 0 && draftProject && (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="project-switcher"
                  className="text-xs font-medium text-slate-500"
                >
                  Project:
                </label>
                <select
                  id="project-switcher"
                  value={draftProject.id}
                  onChange={(e) => handleSwitchProject(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
                >
                  {projects.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.websiteContent.businessName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {hasUnsavedChanges ? (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                Unsaved changes
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Up to date
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Responsive Viewport Switcher */}
            <div
              className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
              role="group"
              aria-label="Preview viewport size"
            >
              {(["desktop", "tablet", "mobile"] as PreviewDevice[]).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDevice(mode)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                      device === mode
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {mode}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarHidden((prev) => !prev)}
              className="hidden rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 lg:inline-flex"
            >
              {sidebarHidden ? "Show Editor" : "Full Preview"}
            </button>

            <div className="flex items-center gap-2">
              {saveMessage && (
                <span className="text-xs font-medium text-emerald-700">
                  {saveMessage}
                </span>
              )}
              <button
                type="button"
                disabled={isSaving || !draftProject}
                onClick={handleSave}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      {isLoading || !draftProject ? (
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-[520px] animate-pulse rounded-2xl bg-white lg:col-span-4" />
            <div className="h-[520px] animate-pulse rounded-2xl bg-white lg:col-span-8" />
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
          {/* Mobile Quick Switcher between Editor & Live Preview */}
          <div className="mb-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1 lg:hidden">
            <button
              type="button"
              onClick={() => {
                setPanelOverride({ key: urlPanelKey, panel: "content" });
                setMobileView("editor");
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mobileView === "editor" && activePanel === "content"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600"
              }`}
            >
              Edit Text
            </button>
            <button
              type="button"
              onClick={() => {
                setPanelOverride({ key: urlPanelKey, panel: "themes" });
                setMobileView("editor");
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mobileView === "editor" && activePanel === "themes"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600"
              }`}
            >
              Themes
            </button>
            <button
              type="button"
              onClick={() => setMobileView("preview")}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mobileView === "preview"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600"
              }`}
            >
              Live Preview
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sidebar: Editor / Theme Gallery */}
            {!sidebarHidden && (
              <aside
                className={`lg:col-span-4 xl:col-span-4 ${
                  mobileView === "preview" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-20">
                  <div className="hidden grid-cols-2 border-b border-slate-200 bg-slate-50 p-1.5 lg:grid">
                    <button
                      type="button"
                      onClick={() =>
                        setPanelOverride({ key: urlPanelKey, panel: "content" })
                      }
                      className={`rounded-xl py-2 text-xs font-semibold transition-colors ${
                        activePanel === "content"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Edit Content
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPanelOverride({ key: urlPanelKey, panel: "themes" })
                      }
                      className={`rounded-xl py-2 text-xs font-semibold transition-colors ${
                        activePanel === "themes"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Switch Theme
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
                    {activePanel === "content" ? (
                      <ContentEditorPanel
                        key={`${draftProject.id}-${resetRevision}`}
                        content={draftProject.websiteContent}
                        onChange={handleContentChange}
                        onReset={handleReset}
                        hasUnsavedChanges={hasUnsavedChanges}
                      />
                    ) : (
                      <ThemeGallery
                        compact
                        selectedThemeId={activeTheme.id}
                        onSelectTheme={handleThemeSelect}
                        recommendedCategory={
                          draftProject.businessCategory ??
                          draftProject.businessInfo.category
                        }
                        previewBusinessName={
                          draftProject.websiteContent.businessName
                        }
                        previewTagline={draftProject.websiteContent.tagline}
                      />
                    )}
                  </div>
                </div>
              </aside>
            )}

            {/* Right Canvas: Live Responsive Website Preview */}
            <section
              className={`${
                sidebarHidden
                  ? "lg:col-span-12"
                  : "lg:col-span-8 xl:col-span-8"
              } ${mobileView === "editor" ? "hidden lg:block" : "block"}`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-xs font-medium text-slate-600">
                  Live Preview · Theme:{" "}
                  <span className="font-semibold text-slate-900">
                    {activeTheme.name}
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  Viewport: <span className="capitalize">{device}</span>
                </p>
              </div>

              <WebsitePreviewCanvas
                themeId={activeTheme.id}
                content={draftProject.websiteContent}
                device={device}
              />
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
