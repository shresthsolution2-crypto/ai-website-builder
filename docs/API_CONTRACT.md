# API Contract

This document defines the canonical data structures, validation rules, and API contracts shared across all three developers.

**Runtime source of truth:** `src/lib/schemas/website.ts` (Zod schemas)
**Inferred TypeScript types:** `src/types/website.ts`, `src/types/renderer.ts`, `src/types/database.ts`

---

## 1. Core Categories & Theme IDs

```ts
type BusinessCategory = "restaurant" | "healthcare" | "agency";

type ThemeId =
  | "restaurant-bistro"
  | "restaurant-modern"
  | "healthcare-clinic"
  | "healthcare-wellness"
  | "agency-studio"
  | "agency-minimal";

type ProjectStatus = "draft" | "published";
type CategorySource = "user" | "ai";
```

---

## 2. Business Information

`category` is optional on initial input so AI category detection can infer it when omitted.

```ts
interface BusinessInfo {
  businessName: string;
  category?: BusinessCategory;
  description: string;
  phone?: string;
  email?: string;
  address?: string;
  services?: string[];
  images?: string[]; // HTTP(S) URLs
}
```

---

## 3. Generated Website Content

Theme-agnostic structured JSON produced by AI and edited by users.

```ts
interface WebsiteServiceItem {
  title: string;
  description: string;
}

interface WebsiteMedia {
  heroImage?: string; // HTTP(S) URL
  galleryImages: string[]; // HTTP(S) URLs (may be empty)
}

interface WebsiteContact {
  phone?: string;
  email?: string;
  address?: string;
}

interface WebsiteContent {
  businessName: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  ctaText: string;
  about: string;
  services: WebsiteServiceItem[];
  media: WebsiteMedia;
  contact: WebsiteContact;
}
```

---

## 4. Theme & Shared Renderer Interfaces

```ts
interface ThemeMetadata {
  id: ThemeId;
  name: string;
  category: BusinessCategory;
  description: string;
  previewImage?: string;
}

type Theme = ThemeMetadata;

// Defined in src/types/renderer.ts
interface WebsiteRendererProps {
  themeId: ThemeId;
  content: WebsiteContent;
  className?: string;
}

interface ThemeComponentProps {
  content: WebsiteContent;
  className?: string;
}
```

---

## 5. Website Project DTOs & Database Mapping

API DTOs use `camelCase`. Postgres `public.projects` rows (`src/types/database.ts`) use `snake_case` (`business_data`, `generated_content`, `business_category`, `selected_theme_id`, `project_name`, `user_id`). Conversion is handled exclusively by `src/lib/projects/mapper.ts`.

```ts
interface WebsiteProject {
  id: string;
  userId: string;
  projectName: string;
  businessCategory: BusinessCategory | null;
  businessInfo: BusinessInfo;
  websiteContent: WebsiteContent;
  selectedThemeId: ThemeId | null;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

interface CreateProjectInput {
  projectName: string;
  businessCategory: BusinessCategory | null;
  businessInfo: BusinessInfo;
  websiteContent: WebsiteContent;
  selectedThemeId: ThemeId | null;
  status?: ProjectStatus;
}

type UpdateProjectInput = Partial<CreateProjectInput>;
```

---

## 6. Standard Error Envelope

All API routes return a consistent JSON error payload on failure:

```ts
type ApiErrorCode =
  | "UNAUTHORIZED"
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "AI_GENERATION_FAILED"
  | "INTERNAL_ERROR";

interface ApiErrorResponse {
  error: {
    code: ApiErrorCode;
    message: string;
    details?: Record<string, string[]>;
  };
}
```

Common HTTP status codes:
- `400` / `422`: Zod validation failure (`VALIDATION_ERROR`)
- `401`: Unauthenticated request (`UNAUTHORIZED`)
- `404`: Project not found or inaccessible under RLS (`NOT_FOUND`)
- `500` / `502`: Internal server error or OpenAI failure (`INTERNAL_ERROR` / `AI_GENERATION_FAILED`)

---

## 7. API Endpoints

### `POST /api/ai/generate`
- **Auth:** Required
- **Purpose:** Detect business category (when `businessInfo.category` is omitted) and generate structured `WebsiteContent`.
- **Request (`GenerateContentRequest`):**
  ```json
  {
    "businessInfo": {
      "businessName": "Sunrise Bistro",
      "description": "Wood-fired artisan pizza and seasonal Italian dishes.",
      "services": ["Wood-fired Pizza", "Private Dining"],
      "images": ["https://example.com/hero.jpg"]
    }
  }
  ```
- **Response `200` (`GenerateContentResponse`):**
  ```ts
  {
    category: BusinessCategory;
    categorySource: "user" | "ai";
    content: WebsiteContent;
  }
  ```

### `GET /api/themes`
- **Auth:** Public or authenticated
- **Query:** Optional `?category=restaurant|healthcare|agency`
- **Response `200`:**
  ```ts
  {
    themes: ThemeMetadata[];
  }
  ```

### `GET /api/projects`
- **Auth:** Required (scoped to authenticated user via RLS)
- **Response `200`:**
  ```ts
  {
    projects: WebsiteProject[];
  }
  ```

### `POST /api/projects`
- **Auth:** Required (`userId` derived strictly from `supabase.auth.getUser()` on the server)
- **Request:** `CreateProjectInput`
- **Response `201`:**
  ```ts
  {
    project: WebsiteProject;
  }
  ```

### `GET /api/projects/[id]`
- **Auth:** Required
- **Response `200`:**
  ```ts
  {
    project: WebsiteProject;
  }
  ```

### `PATCH /api/projects/[id]`
- **Auth:** Required
- **Purpose:** Save edited `websiteContent`, switch `selectedThemeId`, or update project metadata.
- **Request:** `UpdateProjectInput`
- **Response `200`:**
  ```ts
  {
    project: WebsiteProject;
  }
  ```

### `DELETE /api/projects/[id]`
- **Auth:** Required
- **Response `200`:**
  ```ts
  {
    deleted: true;
    id: string;
  }
  ```

---

## 8. Important Rules

- Never duplicate or redefine shared types locally; import from `@/types/website`, `@/types/renderer`, or `@/lib/schemas/website`.
- Always validate external inputs and AI JSON responses with Zod schemas from `src/lib/schemas/website.ts`.
- Never accept `userId` from client payloads when creating or updating projects.
- Discuss any breaking contract changes with the Lead before implementation.
