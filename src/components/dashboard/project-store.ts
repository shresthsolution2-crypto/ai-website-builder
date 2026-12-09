import {
  generateContentResponseSchema,
  websiteProjectSchema,
} from "@/lib/schemas/website";
import type {
  BusinessCategory,
  BusinessInfo,
  CategorySource,
  CreateProjectInput,
  GenerateContentRequest,
  ThemeId,
  UpdateProjectInput,
  WebsiteContent,
  WebsiteProject,
} from "@/types/website";
import { getThemesByCategory } from "@/components/themes/theme-catalog";

const STORAGE_KEY = "ai_website_builder_projects_v2";
const PROJECTS_EVENT = "sitecraft:projects-changed";
const EMPTY_PROJECTS: WebsiteProject[] = [];
const LOCAL_DEMO_USER_ID = "00000000-0000-4000-8000-000000000001";

let cachedRawStorage: string | null | undefined = undefined;
let cachedSortedProjects: WebsiteProject[] = [];

export const SAMPLE_PROJECTS: WebsiteProject[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    userId: LOCAL_DEMO_USER_ID,
    projectName: "Ember & Olive Bistro",
    businessCategory: "restaurant",
    businessInfo: {
      businessName: "Ember & Olive Bistro",
      category: "restaurant",
      description:
        "Wood-fired Mediterranean dining in downtown Portland featuring hyper-local produce, handmade pasta, and natural wines.",
      phone: "(503) 555-0194",
      email: "reservations@emberandolive.com",
      address: "418 NW 11th Ave, Portland, OR",
      services: [
        "Seasonal Tasting Menu",
        "Wood-Fired Hearth Plates",
        "Curated Natural Wine Pairings",
        "Private Courtyard Dining",
      ],
      images: [],
    },
    websiteContent: {
      businessName: "Ember & Olive Bistro",
      tagline: "Wood-fired Mediterranean craft in the heart of Portland",
      heroTitle: "Seasonal plates kissed by oak fire and coastal olive oil",
      heroDescription:
        "Gather around our open hearth for handmade pastas, local Pacific Northwest harvests, and small-producer wines poured with warmth.",
      ctaText: "Reserve a Table",
      about:
        "Founded by Chef Elena Navarro, Ember & Olive Bistro celebrates unhurried dining. Every morning begins with market deliveries from Willamette Valley farms, transformed over live white oak embers into dishes meant to be shared.",
      services: [
        {
          title: "Seasonal Tasting Menu",
          description:
            "Five-course chef selection highlighting peak weekly harvests and fresh seafood.",
        },
        {
          title: "Wood-Fired Hearth Plates",
          description:
            "Charred sourdough, heritage meats, and roasted vegetables straight from our brick oven.",
        },
        {
          title: "Curated Natural Wine Pairings",
          description:
            "Thoughtful pours from low-intervention vineyards across Oregon and the Mediterranean.",
        },
        {
          title: "Private Courtyard Dining",
          description:
            "Intimate heated patio seating for celebrations, rehearsal dinners, and team gatherings.",
        },
      ],
      media: {
        galleryImages: [],
      },
      contact: {
        phone: "(503) 555-0194",
        email: "reservations@emberandolive.com",
        address: "418 NW 11th Ave, Portland, OR",
      },
    },
    selectedThemeId: "restaurant-bistro",
    status: "draft",
    createdAt: "2026-12-02T14:20:00.000Z",
    updatedAt: "2026-12-08T18:45:00.000Z",
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    userId: LOCAL_DEMO_USER_ID,
    projectName: "Harborview Family Clinic",
    businessCategory: "healthcare",
    businessInfo: {
      businessName: "Harborview Family Clinic",
      category: "healthcare",
      description:
        "Patient-centered primary care, preventive diagnostics, and same-day telehealth for families across Seattle.",
      phone: "(206) 555-0148",
      email: "care@harborviewclinic.org",
      address: "1200 Madison St, Suite 300, Seattle, WA",
      services: [
        "Preventive Primary Care",
        "Pediatric & Family Medicine",
        "Same-Day Telehealth Visits",
        "On-Site Lab Diagnostics",
      ],
      images: [],
    },
    websiteContent: {
      businessName: "Harborview Family Clinic",
      tagline: "Thoughtful, accessible healthcare for every stage of life",
      heroTitle: "Modern primary care built around listening first",
      heroDescription:
        "From annual wellness exams to same-day video visits, our board-certified physicians deliver unhurried, evidence-based care for your whole family.",
      ctaText: "Book Appointment",
      about:
        "At Harborview Family Clinic, we believe great healthcare starts with time and trust. Our multidisciplinary team coordinates preventive medicine, lab testing, and specialist referrals under one calm roof.",
      services: [
        {
          title: "Preventive Primary Care",
          description:
            "Comprehensive annual physicals, metabolic screenings, and personalized longevity plans.",
        },
        {
          title: "Pediatric & Family Medicine",
          description:
            "Gentle, continuous care for infants, teens, adults, and older family members.",
        },
        {
          title: "Same-Day Telehealth Visits",
          description:
            "Connect securely with your care team from home within hours of booking.",
        },
        {
          title: "On-Site Lab Diagnostics",
          description:
            "Fast blood panels and point-of-care testing with clear digital results.",
        },
      ],
      media: {
        galleryImages: [],
      },
      contact: {
        phone: "(206) 555-0148",
        email: "care@harborviewclinic.org",
        address: "1200 Madison St, Suite 300, Seattle, WA",
      },
    },
    selectedThemeId: "healthcare-clinic",
    status: "published",
    createdAt: "2026-12-04T09:10:00.000Z",
    updatedAt: "2026-12-07T11:15:00.000Z",
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    userId: LOCAL_DEMO_USER_ID,
    projectName: "Northstar Product Studio",
    businessCategory: "agency",
    businessInfo: {
      businessName: "Northstar Product Studio",
      category: "agency",
      description:
        "B2B SaaS design and full-stack engineering studio helping seed-to-Series B startups ship high-converting products.",
      phone: "(415) 555-0172",
      email: "hello@northstarstudio.co",
      address: "548 Market St, San Francisco, CA",
      services: [
        "Product Strategy & UX Audits",
        "Design Systems & UI Craft",
        "Next.js & TypeScript Engineering",
        "AI Workflow Prototyping",
      ],
      images: [],
    },
    websiteContent: {
      businessName: "Northstar Product Studio",
      tagline: "Design & engineering partners for ambitious software teams",
      heroTitle: "We turn complex product ideas into fast, loved software",
      heroDescription:
        "Senior product designers and full-stack engineers embedded directly with founders to launch flagship web apps, design systems, and AI experiences.",
      ctaText: "Start a Project",
      about:
        "Northstar Product Studio pairs sharp product thinking with production-grade code. Instead of endless slide decks, we ship interactive prototypes in week one and resilient TypeScript applications ready for scale.",
      services: [
        {
          title: "Product Strategy & UX Audits",
          description:
            "Identify activation bottlenecks and align your roadmap around measurable user outcomes.",
        },
        {
          title: "Design Systems & UI Craft",
          description:
            "Accessible, token-driven component libraries built for speed across product squads.",
        },
        {
          title: "Next.js & TypeScript Engineering",
          description:
            "High-performance web applications engineered with clean architecture and automated tests.",
        },
        {
          title: "AI Workflow Prototyping",
          description:
            "Practical LLM-powered interfaces designed with clear guardrails and human control.",
        },
      ],
      media: {
        galleryImages: [],
      },
      contact: {
        phone: "(415) 555-0172",
        email: "hello@northstarstudio.co",
        address: "548 Market St, San Francisco, CA",
      },
    },
    selectedThemeId: "agency-studio",
    status: "draft",
    createdAt: "2026-12-05T16:00:00.000Z",
    updatedAt: "2026-12-09T08:30:00.000Z",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const val = char === "x" ? rand : (rand & 0x3) | 0x8;
    return val.toString(16);
  });
}

function readStoredProjects(): WebsiteProject[] {
  if (!isBrowser()) return SAMPLE_PROJECTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PROJECTS));
      return SAMPLE_PROJECTS;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (item) => websiteProjectSchema.safeParse(item).success
      ) as WebsiteProject[];
      if (valid.length > 0 || parsed.length === 0) {
        return valid;
      }
    }
  } catch {
    // Ignore storage read errors and fall back to sample projects
  }
  return SAMPLE_PROJECTS;
}

function writeStoredProjects(projects: WebsiteProject[]): void {
  if (!isBrowser()) return;
  try {
    const serialized = JSON.stringify(projects);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRawStorage = serialized;
    cachedSortedProjects = [...projects].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    window.dispatchEvent(new Event(PROJECTS_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function subscribeToProjects(onStoreChange: () => void): () => void {
  if (!isBrowser()) return () => {};
  const handler = () => onStoreChange();
  window.addEventListener(PROJECTS_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PROJECTS_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getProjectsSnapshot(): WebsiteProject[] {
  if (!isBrowser()) return EMPTY_PROJECTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawStorage && cachedSortedProjects.length >= 0) {
      return cachedSortedProjects;
    }
    const projects = readStoredProjects();
    const sorted = [...projects].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    cachedRawStorage = window.localStorage.getItem(STORAGE_KEY);
    cachedSortedProjects = sorted;
    return cachedSortedProjects;
  } catch {
    return SAMPLE_PROJECTS;
  }
}

export function getServerProjectsSnapshot(): WebsiteProject[] {
  return EMPTY_PROJECTS;
}

export function listProjects(): WebsiteProject[] {
  const projects = readStoredProjects();
  return [...projects].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function getLocalProjectById(id: string): WebsiteProject | null {
  const projects = readStoredProjects();
  return projects.find((project) => project.id === id) ?? null;
}

export function upsertLocalProject(project: WebsiteProject): WebsiteProject {
  const projects = readStoredProjects();
  const nextProject: WebsiteProject = {
    ...project,
    updatedAt: new Date().toISOString(),
  };
  const existingIndex = projects.findIndex((item) => item.id === project.id);
  const updated =
    existingIndex >= 0
      ? projects.map((item, idx) => (idx === existingIndex ? nextProject : item))
      : [nextProject, ...projects];
  writeStoredProjects(updated);
  return nextProject;
}

export function deleteLocalProject(id: string): WebsiteProject[] {
  const projects = readStoredProjects().filter((item) => item.id !== id);
  writeStoredProjects(projects);
  return projects;
}

export async function syncProjectsFromApi(): Promise<{
  projects: WebsiteProject[];
  source: "api" | "local";
}> {
  try {
    const response = await fetch("/api/projects", {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      const data = (await response.json()) as { projects?: unknown[] };
      if (data && Array.isArray(data.projects)) {
        const parsed = data.projects.filter(
          (item) => websiteProjectSchema.safeParse(item).success
        ) as WebsiteProject[];
        writeStoredProjects(parsed);
        return { projects: listProjects(), source: "api" };
      }
    }
  } catch {
    // Fall back to local store when API is unavailable or unauthenticated
  }
  return { projects: listProjects(), source: "local" };
}

export async function loadProjectById(id: string): Promise<{
  project: WebsiteProject | null;
  source: "api" | "local";
}> {
  const local = getLocalProjectById(id);
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      const data = (await response.json()) as { project?: unknown };
      const parsed = websiteProjectSchema.safeParse(data?.project);
      if (parsed.success) {
        upsertLocalProject(parsed.data);
        return { project: parsed.data, source: "api" };
      }
    }
  } catch {
    // Fall back to local store when API is unavailable
  }
  return { project: local, source: "local" };
}

export async function saveProject(
  project: WebsiteProject,
  options?: { isNew?: boolean }
): Promise<{
  project: WebsiteProject;
  source: "api" | "local";
}> {
  const savedLocal = upsertLocalProject(project);
  const resolvedCategory =
    savedLocal.businessCategory ?? savedLocal.businessInfo.category ?? null;

  try {
    if (options?.isNew) {
      const payload: CreateProjectInput = {
        projectName: savedLocal.projectName,
        businessCategory: resolvedCategory,
        businessInfo: savedLocal.businessInfo,
        websiteContent: savedLocal.websiteContent,
        selectedThemeId: savedLocal.selectedThemeId,
        status: savedLocal.status,
      };
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const data = (await response.json()) as { project?: unknown };
        const parsed = websiteProjectSchema.safeParse(data?.project);
        if (parsed.success) {
          if (parsed.data.id !== savedLocal.id) {
            deleteLocalProject(savedLocal.id);
          }
          upsertLocalProject(parsed.data);
          return { project: parsed.data, source: "api" };
        }
      }
    } else {
      const payload: UpdateProjectInput = {
        projectName: savedLocal.projectName,
        businessCategory: resolvedCategory,
        businessInfo: savedLocal.businessInfo,
        websiteContent: savedLocal.websiteContent,
        selectedThemeId: savedLocal.selectedThemeId,
        status: savedLocal.status,
      };
      const response = await fetch(
        `/api/projects/${encodeURIComponent(savedLocal.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (response.ok) {
        const data = (await response.json()) as { project?: unknown };
        const parsed = websiteProjectSchema.safeParse(data?.project);
        if (parsed.success) {
          upsertLocalProject(parsed.data);
          return { project: parsed.data, source: "api" };
        }
      }
    }
  } catch {
    // Fall back gracefully to local storage persistence
  }

  return { project: savedLocal, source: "local" };
}

export async function deleteProject(id: string): Promise<{
  projects: WebsiteProject[];
  source: "api" | "local";
}> {
  const remaining = deleteLocalProject(id);
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      return { projects: remaining, source: "api" };
    }
  } catch {
    // Fall back gracefully to local deletion
  }
  return { projects: remaining, source: "local" };
}

export function detectBusinessCategoryMock(
  businessName: string,
  description: string
): BusinessCategory {
  const text = `${businessName} ${description}`.toLowerCase();
  if (
    /(restaurant|bistro|cafe|coffee|bakery|kitchen|dining|food|menu|chef|catering|pizza|grill|bar)/.test(
      text
    )
  ) {
    return "restaurant";
  }
  if (
    /(clinic|health|medical|dental|dentist|doctor|patient|wellness|therapy|care|hospital|pharma|pediatric)/.test(
      text
    )
  ) {
    return "healthcare";
  }
  return "agency";
}

function buildMockServices(
  category: BusinessCategory,
  rawServices: string[] | undefined,
  businessName: string
): { title: string; description: string }[] {
  const cleaned = (rawServices ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);

  if (cleaned.length > 0) {
    return cleaned.map((title) => ({
      title,
      description: `Tailored ${title.toLowerCase()} delivered with consistency and care by ${businessName}.`,
    }));
  }

  if (category === "restaurant") {
    return [
      {
        title: "Signature Chef Menu",
        description:
          "Fresh, seasonal dishes crafted daily with locally sourced ingredients.",
      },
      {
        title: "Artisanal Beverages",
        description:
          "Curated wines, craft cocktails, and specialty non-alcoholic pairings.",
      },
      {
        title: "Private Events & Catering",
        description:
          "Bespoke group menus designed for celebrations and corporate gatherings.",
      },
    ];
  }

  if (category === "healthcare") {
    return [
      {
        title: "Comprehensive Consultations",
        description:
          "Unhurried one-on-one evaluations focused on clear answers and personalized plans.",
      },
      {
        title: "Preventive Care & Screening",
        description:
          "Proactive diagnostics and wellness checkups to protect long-term health.",
      },
      {
        title: "Flexible Virtual Follow-Ups",
        description:
          "Convenient telehealth appointments that fit smoothly into your schedule.",
      },
    ];
  }

  return [
    {
      title: "Brand & Product Strategy",
      description:
        "Clear positioning, user research, and roadmaps aligned to measurable growth.",
    },
    {
      title: "UX/UI & Web Design",
      description:
        "High-converting digital interfaces crafted for clarity, accessibility, and speed.",
    },
    {
      title: "Full-Stack Implementation",
      description:
        "Modern web applications engineered with maintainable architecture and polish.",
    },
  ];
}

export function buildMockWebsiteContent(
  info: BusinessInfo,
  resolvedCategory?: BusinessCategory
): WebsiteContent {
  const category =
    resolvedCategory ??
    info.category ??
    detectBusinessCategoryMock(info.businessName, info.description);
  const name = info.businessName.trim() || "Your Business";
  const description = info.description.trim();
  const images = (info.images ?? []).filter(Boolean).slice(0, 12);

  const categoryCopy: Record<
    BusinessCategory,
    {
      tagline: string;
      heroTitle: string;
      heroFallback: string;
      ctaText: string;
      aboutLead: string;
    }
  > = {
    restaurant: {
      tagline: `Crafted flavors & warm hospitality at ${name}`,
      heroTitle: `Welcome to ${name}, where every plate tells a story`,
      heroFallback:
        "Experience thoughtfully prepared seasonal dishes, welcoming service, and an unforgettable table atmosphere.",
      ctaText: "Reserve a Table",
      aboutLead: `${name} brings people together over fresh ingredients, time-honored culinary technique, and genuine hospitality.`,
    },
    healthcare: {
      tagline: `Compassionate, modern care with ${name}`,
      heroTitle: `Trusted care designed around your comfort and clarity`,
      heroFallback:
        "Our dedicated team combines evidence-based medicine with attentive, personalized support for every patient.",
      ctaText: "Book Appointment",
      aboutLead: `At ${name}, every visit begins with listening. We focus on preventive care, transparent communication, and lasting wellness.`,
    },
    agency: {
      tagline: `Strategic digital craft by ${name}`,
      heroTitle: `Turning bold ideas into high-impact digital products`,
      heroFallback:
        "We partner with ambitious brands to design, build, and scale websites and software that drive real results.",
      ctaText: "Start a Project",
      aboutLead: `${name} blends strategic clarity, sharp visual design, and reliable engineering to help teams launch faster and grow with confidence.`,
    },
  };

  const preset = categoryCopy[category];

  return {
    businessName: name,
    tagline: preset.tagline,
    heroTitle: preset.heroTitle,
    heroDescription: description || preset.heroFallback,
    ctaText: preset.ctaText,
    about: description
      ? `${preset.aboutLead} ${description}`
      : preset.aboutLead,
    services: buildMockServices(category, info.services, name),
    media: {
      heroImage: images[0],
      galleryImages: images.slice(1),
    },
    contact: {
      phone: info.phone?.trim() || undefined,
      email: info.email?.trim() || undefined,
      address: info.address?.trim() || undefined,
    },
  };
}

export async function generateWebsiteContent(
  businessInfo: BusinessInfo
): Promise<{
  category: BusinessCategory;
  categorySource: CategorySource;
  content: WebsiteContent;
  source: "api" | "mock";
}> {
  try {
    const requestPayload: GenerateContentRequest = { businessInfo };
    const response = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestPayload),
    });
    if (response.ok) {
      const json = (await response.json()) as unknown;
      const parsed = generateContentResponseSchema.safeParse(json);
      if (parsed.success) {
        return {
          category: parsed.data.category,
          categorySource: parsed.data.categorySource,
          content: parsed.data.content,
          source: "api",
        };
      }
    }
  } catch {
    // Fallback to mock AI generation when backend endpoint is unavailable
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  const categorySource: CategorySource = businessInfo.category ? "user" : "ai";
  const resolvedCategory: BusinessCategory =
    businessInfo.category ??
    detectBusinessCategoryMock(
      businessInfo.businessName,
      businessInfo.description
    );

  return {
    category: resolvedCategory,
    categorySource,
    content: buildMockWebsiteContent(businessInfo, resolvedCategory),
    source: "mock",
  };
}

export function createNewProjectFromGeneration(
  businessInfo: BusinessInfo,
  websiteContent: WebsiteContent,
  resolvedCategory: BusinessCategory,
  selectedThemeId?: ThemeId | null
): WebsiteProject {
  const categoryThemes = getThemesByCategory(resolvedCategory);
  const fallbackThemeId: ThemeId =
    categoryThemes[0]?.id ?? "restaurant-bistro";
  const now = new Date().toISOString();

  return {
    id: generateUuid(),
    userId: LOCAL_DEMO_USER_ID,
    projectName: websiteContent.businessName || businessInfo.businessName,
    businessCategory: resolvedCategory,
    businessInfo,
    websiteContent,
    selectedThemeId: selectedThemeId ?? fallbackThemeId,
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}
