# System Architecture

## 1. Overview

The AI Website Builder uses a modular architecture where business data, AI-generated content, themes, and website rendering remain separate.

## 2. Main Workflow

1. User enters business information.
2. Backend receives and validates the information.
3. AI analyzes the business category.
4. AI generates structured website content.
5. Platform displays compatible themes.
6. User previews and selects a theme.
7. Shared renderer combines business content with the selected theme.
8. User edits website text.
9. Project is saved.

## 3. Main Modules

### Frontend
- Dashboard
- Business details form
- Theme gallery
- Theme preview
- Website editor

### Backend
- API routes
- AI generation service
- Business category detection
- Project management
- Database integration

### AI and Themes
- Category detection
- Content generation
- Theme registry
- Content mapping
- Shared website renderer

## 4. Important Architecture Rules

- Business content must remain independent of theme styling.
- Themes must not contain hardcoded business-specific content.
- AI output must follow a structured JSON schema.
- Validate AI output using Zod.
- Users must explicitly select their preferred theme.
- Changing themes must not delete business content.

## 5. Data Flow

Business Form → Backend API → AI Service → Structured Content → Theme Selection → Shared Renderer → Website Preview → Save Project

## 6. MVP Categories

- Restaurant
- Healthcare
- Digital Agency

Each category will initially have two themes.