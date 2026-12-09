# System Architecture

## 1. Overview

The AI Website Builder uses a modular architecture where business data, AI-generated content, themes, database persistence, and website rendering remain strictly separated.

Zod schemas in `src/lib/schemas/website.ts` are the runtime source of truth for all shared data structures, and canonical TypeScript types are inferred directly via `z.infer` in `src/types/website.ts`.

## 2. Main Workflow

1. User signs in via Supabase Auth.
2. User enters business details and optionally provides images or selects a category.
3. Backend validates the input with Zod and verifies the authenticated user.
4. AI detects the business category if omitted (`restaurant`, `healthcare`, or `agency`) and generates structured `WebsiteContent` JSON.
5. Backend validates the AI output with Zod and returns `{ category, categorySource, content }`.
6. Platform displays compatible themes from the theme registry.
7. User previews themes and selects a theme (`ThemeId`).
8. Shared `WebsiteRenderer` combines `WebsiteContent` with the selected theme component.
9. User edits website text in the editor (updating `WebsiteContent` state while preserving theme independence).
10. Project is saved and updated in Supabase `public.projects` via the project mapper and API routes.

## 3. Main Modules

### Frontend (`dev-frontend`)
- Authentication UI (login / signup)
- Dashboard (saved projects list)
- Business details form & image upload
- Theme gallery & preview wrappers (`src/components/gallery/`)
- Website editor (`src/components/editor/`)

### Backend & Shared Foundation (`dev-lead`)
- Canonical Zod schemas (`src/lib/schemas/`) and TypeScript types (`src/types/`)
- Supabase SSR clients (`src/lib/supabase/server.ts`, `src/lib/supabase/browser.ts`)
- Database-to-DTO mapper (`src/lib/projects/mapper.ts`)
- Database migrations (`supabase/migrations/`)
- API route handlers (`src/app/api/`)

### AI and Themes (`dev-ai-themes`)
- OpenAI category detection and structured content generation (`src/lib/ai/`)
- Theme registry (`src/lib/themes/`)
- Six category themes (`src/components/themes/`)
- Shared website renderer (`src/components/renderer/WebsiteRenderer.tsx`)

## 4. Important Architecture Rules

- **Separation of content and styling:** Business content (`WebsiteContent`) must remain independent of theme styling and layout.
- **No hardcoded business content in themes:** Themes receive `ThemeComponentProps` (`content`, `className?`) and must render strictly from `WebsiteContent`.
- **Zod-first validation:** Validate all incoming API payloads, AI outputs, and database JSONB rows using `src/lib/schemas/website.ts`.
- **Server-only AI calls:** OpenAI API calls and secrets must stay exclusively in server modules and route handlers.
- **User-controlled theme selection:** Switching `selectedThemeId` must preserve `businessInfo` and `websiteContent`.
- **Shared renderer contract:** `WebsiteRenderer` accepts `WebsiteRendererProps` (`themeId`, `content`, `className?`) defined in `src/types/renderer.ts`, keeping Frontend decoupled from theme internals.

## 5. Data Flow & Persistence Mapping

```text
Business Form (BusinessInfo)
  -> POST /api/ai/generate (Zod validation + AI detection/generation)
  -> GenerateContentResponse ({ category, categorySource, content })
  -> Theme Gallery & WebsiteRenderer (ThemeId + WebsiteContent)
  -> Website Editor (mutates WebsiteContent state)
  -> POST /api/projects or PATCH /api/projects/[id]
  -> src/lib/projects/mapper.ts (camelCase DTO <-> snake_case DB row)
  -> Supabase public.projects (RLS: auth.uid() = user_id)
```

### Database-to-API Mapping
- Postgres `public.projects` uses snake_case columns (`business_data`, `generated_content`, `business_category`, `selected_theme_id`, `project_name`, `user_id`, `status`, `created_at`, `updated_at`).
- API routes and Frontend exclusively use camelCase `WebsiteProject` DTOs (`businessInfo`, `websiteContent`, `businessCategory`, `selectedThemeId`, `projectName`, `userId`, `status`, `createdAt`, `updatedAt`).
- `src/lib/projects/mapper.ts` performs validated bidirectional conversion between `ProjectRow` (`src/types/database.ts`) and `WebsiteProject` (`src/types/website.ts`).

## 6. Supabase & Next.js 16 Runtime Guidelines

- **Client Components:** Use `createClient()` from `src/lib/supabase/browser.ts` (`@supabase/ssr`).
- **Server Components & Route Handlers:** Use `await createClient()` from `src/lib/supabase/server.ts` (`@supabase/ssr`).
- **Authentication checks:** Always verify `supabase.auth.getUser()` on the server before querying or mutating projects or invoking AI generation.
- **Next.js 16 `cacheComponents`:** `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`. Any Server Component reading `cookies()` via `server.ts` must be wrapped in a `<Suspense>` boundary.

## 7. MVP Categories & Theme IDs

Three categories with two fixed themes each (six total):

- `restaurant`: `restaurant-bistro`, `restaurant-modern`
- `healthcare`: `healthcare-clinic`, `healthcare-wellness`
- `agency`: `agency-studio`, `agency-minimal`

## 8. Developer Folder Ownership

To prevent merge conflicts across `dev-lead`, `dev-ai-themes`, and `dev-frontend`:

| Developer | Branch | Owned Paths |
|---|---|---|
| **Lead** | `dev-lead` | `src/types/*`, `src/lib/schemas/*`, `src/lib/supabase/*`, `src/lib/projects/*`, `src/app/api/*`, `src/app/auth/*`, `supabase/migrations/*`, `docs/*`, root config (`package.json`, `.gitignore`) |
| **AI & Themes** | `dev-ai-themes` | `src/lib/ai/*`, `src/lib/themes/*`, `src/components/themes/*`, `src/components/renderer/*` |
| **Frontend** | `dev-frontend` | `src/app/` UI pages (`page.tsx`, `layout.tsx`, `globals.css`, `dashboard/`, `projects/`, auth pages), `src/components/ui/*`, `src/components/auth/*`, `src/components/dashboard/*`, `src/components/forms/*`, `src/components/gallery/*`, `src/components/editor/*` |

> **Note:** Frontend theme gallery and preview wrappers belong in `src/components/gallery/` so `src/components/themes/` remains owned exclusively by the AI & Themes developer.
