import { z } from "zod";
import {
  businessCategorySchema,
  businessInfoSchema,
  createProjectInputSchema,
  projectStatusSchema,
  themeIdSchema,
  updateProjectInputSchema,
  websiteContentSchema,
  websiteProjectSchema,
} from "@/lib/schemas/website";
import type {
  ProjectInsert,
  ProjectRow,
  ProjectUpdate,
} from "@/types/database";
import type {
  CreateProjectInput,
  UpdateProjectInput,
  WebsiteProject,
} from "@/types/website";

const userIdSchema = z.uuid();

/**
 * Error thrown when a Supabase project row cannot be validated into a `WebsiteProject` DTO.
 */
export class ProjectMappingError extends Error {
  readonly issues: z.core.$ZodIssue[];

  constructor(message: string, issues: z.core.$ZodIssue[] = []) {
    super(message);
    this.name = "ProjectMappingError";
    this.issues = issues;
  }
}

/**
 * Converts a snake_case `public.projects` database row into a validated camelCase `WebsiteProject` DTO.
 * Throws `ProjectMappingError` if any database column or JSONB payload fails Zod validation.
 */
export function mapProjectRowToWebsiteProject(row: ProjectRow): WebsiteProject {
  const result = safeMapProjectRowToWebsiteProject(row);
  if (!result.success) {
    throw result.error;
  }
  return result.data;
}

/**
 * Non-throwing variant of `mapProjectRowToWebsiteProject` for list endpoints and safe boundary checks.
 */
export function safeMapProjectRowToWebsiteProject(
  row: ProjectRow
):
  | { success: true; data: WebsiteProject }
  | { success: false; error: ProjectMappingError } {
  const businessInfoResult = businessInfoSchema.safeParse(row.business_data);
  if (!businessInfoResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid business_data for project ${row.id}`,
        businessInfoResult.error.issues
      ),
    };
  }

  const websiteContentResult = websiteContentSchema.safeParse(
    row.generated_content
  );
  if (!websiteContentResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid generated_content for project ${row.id}`,
        websiteContentResult.error.issues
      ),
    };
  }

  const categoryResult = businessCategorySchema
    .nullable()
    .safeParse(row.business_category);
  if (!categoryResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid business_category for project ${row.id}`,
        categoryResult.error.issues
      ),
    };
  }

  const themeResult = themeIdSchema.nullable().safeParse(row.selected_theme_id);
  if (!themeResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid selected_theme_id for project ${row.id}`,
        themeResult.error.issues
      ),
    };
  }

  const statusResult = projectStatusSchema.safeParse(row.status);
  if (!statusResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid status for project ${row.id}`,
        statusResult.error.issues
      ),
    };
  }

  const dtoResult = websiteProjectSchema.safeParse({
    id: row.id,
    userId: row.user_id,
    projectName: row.project_name,
    businessCategory: categoryResult.data,
    businessInfo: businessInfoResult.data,
    websiteContent: websiteContentResult.data,
    selectedThemeId: themeResult.data,
    status: statusResult.data,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });

  if (!dtoResult.success) {
    return {
      success: false,
      error: new ProjectMappingError(
        `Invalid project DTO fields for project ${row.id}`,
        dtoResult.error.issues
      ),
    };
  }

  return { success: true, data: dtoResult.data };
}

/**
 * Validates and maps a `CreateProjectInput` DTO into a snake_case `ProjectInsert` row.
 * `userId` must come from verified server auth (`supabase.auth.getUser()`), never from client input.
 */
export function mapCreateProjectToInsert(
  input: CreateProjectInput,
  userId: string
): ProjectInsert {
  const validatedUserId = userIdSchema.parse(userId);
  const validated = createProjectInputSchema.parse(input);

  return {
    user_id: validatedUserId,
    project_name: validated.projectName,
    business_category: validated.businessCategory,
    business_data: validated.businessInfo,
    generated_content: validated.websiteContent,
    selected_theme_id: validated.selectedThemeId,
    status: validated.status ?? "draft",
  };
}

/**
 * Validates and maps a partial `UpdateProjectInput` DTO into a snake_case `ProjectUpdate` payload.
 * Only explicitly provided keys are included so untouched columns are preserved.
 */
export function mapUpdateProjectToUpdate(
  input: UpdateProjectInput
): ProjectUpdate {
  const validated = updateProjectInputSchema.parse(input);
  const update: ProjectUpdate = {};

  if (validated.projectName !== undefined) {
    update.project_name = validated.projectName;
  }
  if (validated.businessCategory !== undefined) {
    update.business_category = validated.businessCategory;
  }
  if (validated.businessInfo !== undefined) {
    update.business_data = validated.businessInfo;
  }
  if (validated.websiteContent !== undefined) {
    update.generated_content = validated.websiteContent;
  }
  if (validated.selectedThemeId !== undefined) {
    update.selected_theme_id = validated.selectedThemeId;
  }
  if (validated.status !== undefined) {
    update.status = validated.status;
  }

  return update;
}
