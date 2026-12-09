# AI Website Builder — Project Instructions

## 1. Project Overview
We are building an AI-powered SaaS website builder. Users provide business details, images, and content. AI analyzes the business category and generates structured website content.

Users can choose from multiple website themes and preview the generated website.

## 2. MVP Scope
Build only these features for the initial MVP:
- Business details form
- AI-based business category detection
- AI content generation
- Three categories: Restaurant, Healthcare, Digital Agency
- Two themes per category (six themes total)
- Theme gallery and preview
- User-controlled theme selection
- Website rendering
- Basic text editing
- Save project

Avoid advanced features outside the MVP.

## 3. Technology Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Shadcn/UI
- OpenAI API
- Zod validation
- Supabase for database, authentication, and storage
- GitHub for version control
- Vercel for deployment

## 4. Core Architecture Rules
- Keep business content separate from theme styling.
- AI must generate structured JSON, never arbitrary executable React or JavaScript.
- Validate AI-generated data using Zod.
- Use a shared website renderer.
- Theme selection must always remain under user control.
- Switching themes must preserve business content.
- Keep components reusable and maintainable.

## 5. Team Responsibilities
- Lead: project setup, backend, shared schemas, database, API integration, deployment coordination, and QA.
- Frontend developer: dashboard, forms, theme gallery, previews, editor UI, and responsive layouts.
- AI and Themes developer: AI generation, category detection, theme registry, six themes, content mapping, and renderer.

## 6. Git Rules
- main: stable production-ready code.
- develop: shared integration branch.
- dev-lead: lead developer branch.
- dev-frontend: frontend developer branch.
- dev-ai-themes: AI and themes developer branch.

Each developer must work only on their assigned branch.
Never commit directly to main or develop.
Use pull requests to merge feature branches into develop.

## 7. Security Rules
- Never expose API keys or secrets in frontend code.
- Keep OpenAI API calls on the server.
- Never commit .env.local.
- Validate all incoming data.
- Apply appropriate Supabase security policies.

## 8. Development Guidelines
- Read relevant documentation before making changes.
- Coordinate shared schema and API contract changes.
- Do not overwrite another developer's work.
- Avoid unnecessary dependencies and overengineering.
- Focus on a working MVP first.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
