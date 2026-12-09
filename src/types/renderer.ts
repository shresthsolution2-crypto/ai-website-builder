import type { ThemeId, WebsiteContent } from "./website";

/**
 * Shared contract between the AI/Themes renderer implementation and Frontend UI pages.
 * Changing `themeId` must preserve `content` without altering business data.
 */
export interface WebsiteRendererProps {
  themeId: ThemeId;
  content: WebsiteContent;
  className?: string;
}

/**
 * Contract implemented by each of the six category theme components.
 */
export interface ThemeComponentProps {
  content: WebsiteContent;
  className?: string;
}
