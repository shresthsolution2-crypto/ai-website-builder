"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CATEGORY_META_LIST,
  getCategoryLabel,
  type BusinessCategory,
  type Theme,
  type ThemeId,
} from "@/components/dashboard/types";
import {
  fetchThemes,
  getThemeTokens,
  MOCK_THEMES,
} from "@/components/themes/theme-catalog";

interface ThemeGalleryProps {
  selectedThemeId: ThemeId | string;
  onSelectTheme: (theme: Theme) => void;
  recommendedCategory?: BusinessCategory;
  previewBusinessName?: string;
  previewTagline?: string;
  compact?: boolean;
}

export function ThemeGallery({
  selectedThemeId,
  onSelectTheme,
  recommendedCategory,
  previewBusinessName,
  previewTagline,
  compact = false,
}: ThemeGalleryProps) {
  const [themes, setThemes] = useState<Theme[]>(MOCK_THEMES);
  const [source, setSource] = useState<"api" | "mock">("mock");
  const [categoryOverride, setCategoryOverride] = useState<{
    recommendedKey: BusinessCategory | undefined;
    value: BusinessCategory | "all";
  } | null>(null);
  const filterCategory =
    categoryOverride && categoryOverride.recommendedKey === recommendedCategory
      ? categoryOverride.value
      : (recommendedCategory ?? "all");

  useEffect(() => {
    let active = true;
    fetchThemes().then((result) => {
      if (!active) return;
      setThemes(result.themes);
      setSource(result.source);
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleThemes = useMemo(() => {
    if (filterCategory === "all") return themes;
    return themes.filter((theme) => theme.category === filterCategory);
  }, [themes, filterCategory]);

  const sampleHeading = previewBusinessName?.trim() || "Your Brand Name";
  const sampleSub =
    previewTagline?.trim() || "Structured content styled dynamically";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Theme Gallery ({themes.length} Themes)
          </h3>
          <p className="text-xs text-slate-600">
            Select a visual theme. Switching themes always keeps your business
            content intact.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {source === "api" ? "Live Theme Registry" : "Curated MVP Registry"}
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() =>
            setCategoryOverride({
              recommendedKey: recommendedCategory,
              value: "all",
            })
          }
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
            filterCategory === "all"
              ? "bg-slate-900 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          All ({themes.length})
        </button>
        {CATEGORY_META_LIST.map((category) => {
          const isRecommended = recommendedCategory === category.value;
          return (
            <button
              key={category.value}
              type="button"
              onClick={() =>
                setCategoryOverride({
                  recommendedKey: recommendedCategory,
                  value: category.value,
                })
              }
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                filterCategory === category.value
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {category.shortLabel}
              {isRecommended ? " (Recommended)" : ""}
            </button>
          );
        })}
      </div>

      {/* Theme Cards Grid */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          compact ? "sm:grid-cols-2 lg:grid-cols-1" : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {visibleThemes.map((theme) => {
          const tokens = getThemeTokens(theme.id);
          const isSelected = theme.id === selectedThemeId;
          const isRecommended = recommendedCategory === theme.category;

          return (
            <div
              key={theme.id}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all ${
                isSelected
                  ? "border-indigo-600 ring-2 ring-indigo-600/20 shadow-md"
                  : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <div>
                {/* Wireframe Thumbnail */}
                <div
                  className={`relative border-b border-slate-100 p-4 ${tokens.palette.pageBg}`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-700 shadow-xs">
                      {tokens.badgeText}
                    </span>
                    {isRecommended && (
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Best Match
                      </span>
                    )}
                  </div>

                  {/* Mini Website Mockup */}
                  <div
                    className={`overflow-hidden rounded-xl border ${tokens.palette.cardBorder} shadow-xs`}
                  >
                    <div className={`p-3 ${tokens.palette.heroBg}`}>
                      <p
                        className={`truncate text-xs font-bold ${tokens.palette.heroText} ${
                          tokens.fontStyle === "serif" ? "font-serif" : ""
                        }`}
                      >
                        {sampleHeading}
                      </p>
                      <p
                        className={`mt-0.5 truncate text-[10px] ${tokens.palette.heroSubtext}`}
                      >
                        {sampleSub}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded px-2 py-0.5 text-[9px] font-semibold ${tokens.palette.accentBg} ${tokens.palette.accentText}`}
                      >
                        Explore
                      </span>
                    </div>
                    <div
                      className={`grid grid-cols-3 gap-1.5 p-2 ${tokens.palette.surfaceBg}`}
                    >
                      {[1, 2, 3].map((slot) => (
                        <div
                          key={slot}
                          className={`h-6 rounded border ${tokens.palette.cardBg} ${tokens.palette.cardBorder}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Theme Metadata */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {theme.name}
                      </h4>
                      <p className="text-[11px] font-medium text-slate-500">
                        {getCategoryLabel(theme.category)} Category
                      </p>
                    </div>
                    <div className="flex items-center gap-1 pt-0.5">
                      {tokens.swatchColors.map((color, idx) => (
                        <span
                          key={`${theme.id}-color-${idx}`}
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {theme.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSelectTheme(theme)}
                  className={`w-full rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {isSelected ? "✓ Selected Theme" : "Select Theme"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
