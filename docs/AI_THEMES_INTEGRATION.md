# AI & Themes Integration Guide

This document describes the AI services, Zod schemas, themes, and shared website renderer implemented for the AI Website Builder SaaS.

## Owned Modules

- `src/types/ai/index.ts` — Shared TypeScript interfaces (`BusinessInfo`, `CategoryAnalysisResult`, `WebsiteContent`, `Theme`, `ThemeStyles`).
- `src/schemas/ai/index.ts` — Zod validation schemas for all inputs and AI outputs.
- `src/services/ai/category-analyzer.ts` — `analyzeBusinessCategory(input)` for `restaurant`, `healthcare`, and `agency`.
- `src/services/ai/content-generator.ts` — `generateWebsiteContent(info)` for structured website content.
- `src/themes/themes.ts` & `src/themes/index.ts` — 6 themes (2 per category) with `getAllThemes()`, `getThemesByCategory()`, and `getThemeById()`.
- `src/components/website-renderer/WebsiteRenderer.tsx` — Shared renderer that validates `WebsiteContent` and applies `ThemeStyles` without mutating content on theme switch.

## OpenAI & Mock Fallback

Both `analyzeBusinessCategory` and `generateWebsiteContent` are server-only functions:
- They throw if called in a browser environment (`typeof window !== "undefined"`).
- When `process.env.OPENAI_API_KEY` is set, they call `https://api.openai.com/v1/chat/completions` (`gpt-4o-mini`) with `response_format: { type: "json_object" }` and validate the response with Zod.
- When `OPENAI_API_KEY` is not set or the API call fails, they fall back to deterministic, realistic mock data that passes the same Zod schemas.

## Remaining Integration Requirements

1. **Environment Variable**: Set `OPENAI_API_KEY` in `.env.local` (server-side only) to enable live OpenAI generation.
2. **API Routes**: Wire `analyzeBusinessCategory` and `generateWebsiteContent` into `src/app/api/ai/generate/route.ts`, and `getAllThemes` / `getThemesByCategory` into `src/app/api/themes/route.ts`.
3. **Editor & Preview**: Pass `content` and `themeId` (plus `onThemeChange` / `showThemeSwitcher`) to `<WebsiteRenderer />` in the preview/editor views.
