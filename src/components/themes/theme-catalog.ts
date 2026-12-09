import type { BusinessCategory, Theme } from "@/components/dashboard/types";

export interface ThemeVisualTokens {
  id: string;
  layoutVariant: "editorial" | "modern" | "clinical" | "warm" | "bold" | "minimal";
  badgeText: string;
  palette: {
    pageBg: string;
    surfaceBg: string;
    heroBg: string;
    heroText: string;
    heroSubtext: string;
    accentBg: string;
    accentText: string;
    accentBorder: string;
    headingText: string;
    bodyText: string;
    mutedText: string;
    cardBg: string;
    cardBorder: string;
    footerBg: string;
    footerText: string;
  };
  fontStyle: "serif" | "sans" | "mono-accent";
  swatchColors: [string, string, string];
}

export const MOCK_THEMES: Theme[] = [
  // Restaurant (2 themes)
  {
    id: "restaurant-bistro-noir",
    name: "Bistro Noir",
    category: "restaurant",
    description:
      "Warm charcoal and amber editorial layout crafted for upscale dining, wine bars, and chef-led kitchens.",
  },
  {
    id: "restaurant-sunlit-terrace",
    name: "Sunlit Terrace",
    category: "restaurant",
    description:
      "Inviting cream, terracotta, and olive aesthetic ideal for cafes, bakeries, and neighborhood kitchens.",
  },
  // Healthcare (2 themes)
  {
    id: "healthcare-serene-clinic",
    name: "Serene Clinic",
    category: "healthcare",
    description:
      "Calm clinical blue and crisp white structure engineered to build immediate patient trust and clarity.",
  },
  {
    id: "healthcare-vital-care",
    name: "Vital Care",
    category: "healthcare",
    description:
      "Warm sage and soft neutral design tailored for holistic wellness, dental studios, and family practices.",
  },
  // Digital Agency (2 themes)
  {
    id: "agency-studio-grid",
    name: "Studio Grid",
    category: "agency",
    description:
      "High-contrast obsidian and electric indigo layout built for modern product, design, and software studios.",
  },
  {
    id: "agency-clarity-lab",
    name: "Clarity Lab",
    category: "agency",
    description:
      "Sharp architectural white-space layout with bold slate typography for B2B consultancies and creative teams.",
  },
];

export const THEME_VISUAL_TOKENS: Record<string, ThemeVisualTokens> = {
  "restaurant-bistro-noir": {
    id: "restaurant-bistro-noir",
    layoutVariant: "editorial",
    badgeText: "Editorial Dining",
    fontStyle: "serif",
    swatchColors: ["#1c1917", "#d97706", "#fafaf9"],
    palette: {
      pageBg: "bg-stone-950",
      surfaceBg: "bg-stone-900",
      heroBg: "bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950/60",
      heroText: "text-amber-50",
      heroSubtext: "text-stone-300",
      accentBg: "bg-amber-500",
      accentText: "text-stone-950",
      accentBorder: "border-amber-500/40",
      headingText: "text-amber-50",
      bodyText: "text-stone-300",
      mutedText: "text-stone-400",
      cardBg: "bg-stone-900/90",
      cardBorder: "border-stone-800",
      footerBg: "bg-black",
      footerText: "text-stone-400",
    },
  },
  "restaurant-sunlit-terrace": {
    id: "restaurant-sunlit-terrace",
    layoutVariant: "warm",
    badgeText: "Warm Hospitality",
    fontStyle: "serif",
    swatchColors: ["#fffbeb", "#c2410c", "#3f6212"],
    palette: {
      pageBg: "bg-amber-50/60",
      surfaceBg: "bg-white",
      heroBg: "bg-gradient-to-br from-orange-50 via-amber-50 to-stone-100",
      heroText: "text-stone-900",
      heroSubtext: "text-stone-600",
      accentBg: "bg-orange-700",
      accentText: "text-white",
      accentBorder: "border-orange-200",
      headingText: "text-stone-900",
      bodyText: "text-stone-700",
      mutedText: "text-stone-500",
      cardBg: "bg-white",
      cardBorder: "border-amber-200/80",
      footerBg: "bg-stone-900",
      footerText: "text-stone-300",
    },
  },
  "healthcare-serene-clinic": {
    id: "healthcare-serene-clinic",
    layoutVariant: "clinical",
    badgeText: "Trusted Medical",
    fontStyle: "sans",
    swatchColors: ["#f8fafc", "#0284c7", "#0f172a"],
    palette: {
      pageBg: "bg-slate-50",
      surfaceBg: "bg-white",
      heroBg: "bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-900",
      heroText: "text-white",
      heroSubtext: "text-sky-100",
      accentBg: "bg-sky-600",
      accentText: "text-white",
      accentBorder: "border-sky-200",
      headingText: "text-slate-900",
      bodyText: "text-slate-600",
      mutedText: "text-slate-500",
      cardBg: "bg-white",
      cardBorder: "border-slate-200",
      footerBg: "bg-slate-900",
      footerText: "text-slate-300",
    },
  },
  "healthcare-vital-care": {
    id: "healthcare-vital-care",
    layoutVariant: "minimal",
    badgeText: "Holistic Wellness",
    fontStyle: "sans",
    swatchColors: ["#f0fdf4", "#0f766e", "#134e4a"],
    palette: {
      pageBg: "bg-emerald-50/40",
      surfaceBg: "bg-white",
      heroBg: "bg-gradient-to-br from-teal-50 via-emerald-50 to-white",
      heroText: "text-teal-950",
      heroSubtext: "text-teal-800/80",
      accentBg: "bg-teal-700",
      accentText: "text-white",
      accentBorder: "border-teal-200",
      headingText: "text-teal-950",
      bodyText: "text-slate-700",
      mutedText: "text-slate-500",
      cardBg: "bg-white",
      cardBorder: "border-teal-100",
      footerBg: "bg-teal-950",
      footerText: "text-teal-100",
    },
  },
  "agency-studio-grid": {
    id: "agency-studio-grid",
    layoutVariant: "bold",
    badgeText: "Bold Digital",
    fontStyle: "mono-accent",
    swatchColors: ["#09090b", "#6366f1", "#e4e4e7"],
    palette: {
      pageBg: "bg-zinc-950",
      surfaceBg: "bg-zinc-900",
      heroBg: "bg-gradient-to-br from-zinc-950 via-indigo-950/70 to-zinc-900",
      heroText: "text-white",
      heroSubtext: "text-zinc-300",
      accentBg: "bg-indigo-500",
      accentText: "text-white",
      accentBorder: "border-indigo-500/40",
      headingText: "text-white",
      bodyText: "text-zinc-300",
      mutedText: "text-zinc-400",
      cardBg: "bg-zinc-900",
      cardBorder: "border-zinc-800",
      footerBg: "bg-black",
      footerText: "text-zinc-400",
    },
  },
  "agency-clarity-lab": {
    id: "agency-clarity-lab",
    layoutVariant: "modern",
    badgeText: "Swiss Minimal",
    fontStyle: "sans",
    swatchColors: ["#ffffff", "#18181b", "#2563eb"],
    palette: {
      pageBg: "bg-white",
      surfaceBg: "bg-zinc-50",
      heroBg: "bg-gradient-to-br from-zinc-50 via-white to-blue-50/60",
      heroText: "text-zinc-950",
      heroSubtext: "text-zinc-600",
      accentBg: "bg-blue-600",
      accentText: "text-white",
      accentBorder: "border-zinc-200",
      headingText: "text-zinc-950",
      bodyText: "text-zinc-600",
      mutedText: "text-zinc-500",
      cardBg: "bg-white",
      cardBorder: "border-zinc-200",
      footerBg: "bg-zinc-950",
      footerText: "text-zinc-300",
    },
  },
};

export function getThemeById(themeId: string): Theme {
  return (
    MOCK_THEMES.find((theme) => theme.id === themeId) ?? MOCK_THEMES[0]
  );
}

export function getThemesByCategory(category: BusinessCategory): Theme[] {
  return MOCK_THEMES.filter((theme) => theme.category === category);
}

export function getThemeTokens(themeId: string): ThemeVisualTokens {
  return (
    THEME_VISUAL_TOKENS[themeId] ??
    THEME_VISUAL_TOKENS[MOCK_THEMES[0].id]
  );
}

export async function fetchThemes(): Promise<{
  themes: Theme[];
  source: "api" | "mock";
}> {
  try {
    const response = await fetch("/api/themes", {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      const data = (await response.json()) as unknown;
      if (Array.isArray(data) && data.length > 0) {
        return { themes: data as Theme[], source: "api" };
      }
    }
  } catch {
    // Fallback to mock catalog when backend route is not yet wired
  }
  return { themes: MOCK_THEMES, source: "mock" };
}
