import {
  THEME_IDS,
  type BusinessCategory,
  type ThemeId,
  type ThemeMetadata,
} from "@/types/website";

export interface ThemeVisualTokens {
  id: ThemeId;
  layoutVariant:
    | "editorial"
    | "modern"
    | "clinical"
    | "warm"
    | "bold"
    | "minimal";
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

export const MOCK_THEMES: ThemeMetadata[] = [
  // Restaurant (2 themes)
  {
    id: "restaurant-bistro",
    name: "Bistro Noir",
    category: "restaurant",
    description:
      "Warm charcoal and amber editorial layout crafted for upscale dining, wine bars, and chef-led kitchens.",
  },
  {
    id: "restaurant-modern",
    name: "Sunlit Terrace",
    category: "restaurant",
    description:
      "Inviting cream, terracotta, and olive aesthetic ideal for cafes, bakeries, and neighborhood kitchens.",
  },
  // Healthcare (2 themes)
  {
    id: "healthcare-clinic",
    name: "Serene Clinic",
    category: "healthcare",
    description:
      "Calm clinical blue and crisp white structure engineered to build immediate patient trust and clarity.",
  },
  {
    id: "healthcare-wellness",
    name: "Vital Care",
    category: "healthcare",
    description:
      "Warm sage and soft neutral design tailored for holistic wellness, dental studios, and family practices.",
  },
  // Digital Agency (2 themes)
  {
    id: "agency-studio",
    name: "Studio Grid",
    category: "agency",
    description:
      "High-contrast obsidian and electric indigo layout built for modern product, design, and software studios.",
  },
  {
    id: "agency-minimal",
    name: "Clarity Lab",
    category: "agency",
    description:
      "Sharp architectural white-space layout with bold slate typography for B2B consultancies and creative teams.",
  },
];

export const THEME_VISUAL_TOKENS: Record<ThemeId, ThemeVisualTokens> = {
  "restaurant-bistro": {
    id: "restaurant-bistro",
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
  "restaurant-modern": {
    id: "restaurant-modern",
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
  "healthcare-clinic": {
    id: "healthcare-clinic",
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
  "healthcare-wellness": {
    id: "healthcare-wellness",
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
  "agency-studio": {
    id: "agency-studio",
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
  "agency-minimal": {
    id: "agency-minimal",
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

export function isValidThemeId(value: string | null | undefined): value is ThemeId {
  return Boolean(value && (THEME_IDS as readonly string[]).includes(value));
}

export function getThemeById(
  themeId: ThemeId | string | null | undefined
): ThemeMetadata {
  if (isValidThemeId(themeId)) {
    const found = MOCK_THEMES.find((theme) => theme.id === themeId);
    if (found) return found;
  }
  return MOCK_THEMES[0];
}

export function getThemesByCategory(
  category: BusinessCategory
): ThemeMetadata[] {
  return MOCK_THEMES.filter((theme) => theme.category === category);
}

export function getThemeTokens(
  themeId: ThemeId | string | null | undefined
): ThemeVisualTokens {
  if (isValidThemeId(themeId)) {
    return THEME_VISUAL_TOKENS[themeId];
  }
  return THEME_VISUAL_TOKENS[MOCK_THEMES[0].id];
}

export async function fetchThemes(category?: BusinessCategory): Promise<{
  themes: ThemeMetadata[];
  source: "api" | "mock";
}> {
  const endpoint = category
    ? `/api/themes?category=${encodeURIComponent(category)}`
    : "/api/themes";

  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      const data = (await response.json()) as { themes?: ThemeMetadata[] };
      if (data && Array.isArray(data.themes) && data.themes.length > 0) {
        return { themes: data.themes, source: "api" };
      }
    }
  } catch {
    // Fallback to mock catalog when backend route is unavailable
  }

  return {
    themes: category ? getThemesByCategory(category) : MOCK_THEMES,
    source: "mock",
  };
}
