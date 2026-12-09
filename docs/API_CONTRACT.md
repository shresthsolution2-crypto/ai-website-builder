# API Contract

This document defines the common data structures and API expectations for all developers.

## 1. Business Information

```ts
type BusinessCategory = "restaurant" | "healthcare" | "agency";

interface BusinessInfo {
  businessName: string;
  category: BusinessCategory;
  description: string;
  phone?: string;
  email?: string;
  address?: string;
  services?: string[];
  images?: string[];
}
```

## 2. Generated Website Content

```ts
interface WebsiteContent {
  businessName: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  about: string;
  services: {
    title: string;
    description: string;
  }[];
  contact: {
    phone?: string;
    email?: string;
    address?: string;
  };
}
```

## 3. Theme Information

```ts
interface Theme {
  id: string;
  name: string;
  category: BusinessCategory;
  description: string;
  previewImage?: string;
}
```

## 4. Website Project

```ts
interface WebsiteProject {
  id: string;
  businessInfo: BusinessInfo;
  websiteContent: WebsiteContent;
  selectedThemeId: string;
  createdAt: string;
  updatedAt: string;
}
```

## 5. Initial API Endpoints

### POST /api/ai/generate

Purpose: Generate website content using business information.

Request:
- BusinessInfo

Response:
- WebsiteContent

### GET /api/themes

Purpose: Retrieve available themes.

Response:
- Array of Theme

### POST /api/projects

Purpose: Save a website project.

Request:
- WebsiteProject

Response:
- Saved project

### GET /api/projects/:id

Purpose: Retrieve a saved project.

Response:
- WebsiteProject

## 6. Important Rules

- All developers must follow these shared interfaces.
- Use Zod to validate API inputs and AI-generated outputs.
- Do not independently rename shared fields.
- Discuss contract changes with the lead before implementation.
- Keep API responses consistent across the application.