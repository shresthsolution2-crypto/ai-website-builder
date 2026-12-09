"use client";

import Link from "next/link";
import { useState } from "react";
import {
  getCategoryLabel,
  type BusinessCategory,
  type WebsiteProject,
} from "@/components/dashboard/types";
import {
  getThemeById,
  getThemeTokens,
} from "@/components/themes/theme-catalog";

interface ProjectCardProps {
  project: WebsiteProject;
  onDelete: (id: string) => void;
}

const CATEGORY_BADGE_STYLES: Record<BusinessCategory, string> = {
  restaurant: "border-amber-200 bg-amber-50 text-amber-800",
  healthcare: "border-sky-200 bg-sky-50 text-sky-800",
  agency: "border-indigo-200 bg-indigo-50 text-indigo-800",
};

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const category: BusinessCategory =
    project.businessCategory ?? project.businessInfo.category ?? "agency";
  const theme = getThemeById(project.selectedThemeId);
  const tokens = getThemeTokens(theme.id);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md">
      {/* Mini visual preview strip */}
      <div>
        <div
          className={`relative border-b border-slate-100 p-4 ${tokens.palette.heroBg}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-800 shadow-xs">
              <span className="flex items-center gap-0.5">
                {tokens.swatchColors.map((hex, index) => (
                  <span
                    key={`${theme.id}-swatch-${index}`}
                    className="h-2 w-2 rounded-full border border-black/10"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              {theme.name}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_BADGE_STYLES[category]}`}
            >
              {getCategoryLabel(category)}
            </span>
          </div>

          <div className="mt-4">
            <p
              className={`truncate text-base font-bold ${tokens.palette.heroText}`}
            >
              {project.websiteContent.businessName || project.projectName}
            </p>
            <p
              className={`mt-1 line-clamp-2 text-xs leading-relaxed ${tokens.palette.heroSubtext}`}
            >
              {project.websiteContent.tagline}
            </p>
          </div>
        </div>

        <div className="p-5">
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {project.websiteContent.heroDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700">
              {project.websiteContent.services.length} Services
            </span>
            <span
              className={`rounded-md px-2 py-1 font-medium capitalize ${
                project.status === "published"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {project.status}
            </span>
            <span>Updated {formatDate(project.updatedAt)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/preview?projectId=${encodeURIComponent(project.id)}`}
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Preview & Edit
          </Link>
          <Link
            href={`/preview?projectId=${encodeURIComponent(project.id)}&panel=themes`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            Switch Theme
          </Link>
        </div>

        {confirmingDelete ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onDelete(project.id)}
              className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}
