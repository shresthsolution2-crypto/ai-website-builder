import type { z } from "zod";
import type {
  apiErrorCodeSchema,
  apiErrorResponseSchema,
  businessCategorySchema,
  businessInfoSchema,
  categorySourceSchema,
  createProjectInputSchema,
  generateContentRequestSchema,
  generateContentResponseSchema,
  projectStatusSchema,
  themeIdSchema,
  themeMetadataSchema,
  updateProjectInputSchema,
  websiteContactSchema,
  websiteContentSchema,
  websiteMediaSchema,
  websiteProjectSchema,
  websiteServiceItemSchema,
} from "@/lib/schemas/website";

export {
  API_ERROR_CODES,
  BUSINESS_CATEGORIES,
  CATEGORY_SOURCES,
  PROJECT_STATUSES,
  THEME_IDS,
} from "@/lib/schemas/website";

export type BusinessCategory = z.infer<typeof businessCategorySchema>;
export type ThemeId = z.infer<typeof themeIdSchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type CategorySource = z.infer<typeof categorySourceSchema>;
export type ApiErrorCode = z.infer<typeof apiErrorCodeSchema>;

export type BusinessInfo = z.infer<typeof businessInfoSchema>;
export type WebsiteServiceItem = z.infer<typeof websiteServiceItemSchema>;
export type WebsiteMedia = z.infer<typeof websiteMediaSchema>;
export type WebsiteContact = z.infer<typeof websiteContactSchema>;
export type WebsiteContent = z.infer<typeof websiteContentSchema>;

export type ThemeMetadata = z.infer<typeof themeMetadataSchema>;
/** Alias preserved for backward compatibility with initial API contract naming. */
export type Theme = ThemeMetadata;

export type WebsiteProject = z.infer<typeof websiteProjectSchema>;
export type CreateProjectInput = z.infer<typeof createProjectInputSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectInputSchema>;

export type GenerateContentRequest = z.infer<typeof generateContentRequestSchema>;
export type GenerateContentResponse = z.infer<typeof generateContentResponseSchema>;
export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>;
