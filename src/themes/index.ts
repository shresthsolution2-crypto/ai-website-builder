import type { BusinessCategory, Theme } from "@/types/ai";
import { WEBSITE_THEMES } from "./themes";

export { WEBSITE_THEMES };

export function getAllThemes(): Theme[] {
  return WEBSITE_THEMES;
}

export function getThemesByCategory(category: BusinessCategory): Theme[] {
  return WEBSITE_THEMES.filter((theme) => theme.category === category);
}

export function getThemeById(themeId: string): Theme | undefined {
  return WEBSITE_THEMES.find((theme) => theme.id === themeId);
}
