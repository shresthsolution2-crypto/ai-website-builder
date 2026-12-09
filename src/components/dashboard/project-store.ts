import type {
  BusinessCategory,
  BusinessInfo,
  WebsiteContent,
  WebsiteProject,
} from "@/components/dashboard/types";
import { getThemesByCategory } from "@/components/themes/theme-catalog";

const STORAGE_KEY = "ai_website_builder_projects_v1";
const PROJECTS_EVENT = "sitecraft:projects-changed";
const EMPTY_PROJECTS: WebsiteProject[] = [];

let cachedRawStorage: string | null | undefined = undefined;
let cachedSortedProjects: WebsiteProject[] = [];

export const SAMPLE_PROJECTS: WebsiteProject[] = [
  {
    id: "proj-ember-bistro",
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
      contact: {
        phone: "(503) 555-0194",
        email: "reservations@emberandolive.com",
        address: "418 NW 11th Ave, Portland, OR",
      },
    },
    selectedThemeId: "restaurant-bistro-noir",
    createdAt: "2026-12-02T14:20:00.000Z",
    updatedAt: "2026-12-08T18:45:00.000Z",
  },
  {
    id: "proj-harbor-health",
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
      contact: {
        phone: "(206) 555-0148",
        email: "care@harborviewclinic.org",
        address: "1200 Madison St, Suite 300, Seattle, WA",
      },
    },
    selectedThemeId: "healthcare-serene-clinic",
    createdAt: "2026-12-04T09:10:00.000Z",
    updatedAt: "2026-12-07T11:15:00.000Z",
  },
  {
    id: "proj-northstar-digital",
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
      contact: {
        phone: "(415) 555-0172",
        email: "hello@northstarstudio.co",
        address: "548 Market St, San Francisco, CA",
      },
    },
    selectedThemeId: "agency-studio-grid",
    createdAt: "2026-12-05T16:00:00.000Z",
    updatedAt: "2026-12-09T08:30:00.000Z",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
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
      return parsed as WebsiteProject[];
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
      const apiProject = (await response.json()) as WebsiteProject;
      if (apiProject && apiProject.id) {
        upsertLocalProject(apiProject);
        return { project: apiProject, source: "api" };
      }
    }
  } catch {
    // Fall back to local store when API is unavailable
  }
  return { project: local, source: "local" };
}

export async function saveProject(project: WebsiteProject): Promise<{
  project: WebsiteProject;
  source: "api" | "local";
}> {
  const savedLocal = upsertLocalProject(project);
  try {
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(savedLocal),
    });
    if (response.ok) {
      const apiSaved = (await response.json()) as WebsiteProject;
      if (apiSaved && apiSaved.id) {
        upsertLocalProject(apiSaved);
        return { project: apiSaved, source: "api" };
      }
    }
  } catch {
    // Fall back gracefully to local storage persistence
  }
  return { project: savedLocal, source: "local" };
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
    .filter(Boolean);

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

export function buildMockWebsiteContent(info: BusinessInfo): WebsiteContent {
  const name = info.businessName.trim() || "Your Business";
  const description = info.description.trim();

  const categoryCopy: Record<
    BusinessCategory,
    { tagline: string; heroTitle: string; heroFallback: string; aboutLead: string }
  > = {
    restaurant: {
      tagline: `Crafted flavors & warm hospitality at ${name}`,
      heroTitle: `Welcome to ${name}, where every plate tells a story`,
      heroFallback:
        "Experience thoughtfully prepared seasonal dishes, welcoming service, and an unforgettable table atmosphere.",
      aboutLead: `${name} brings people together over fresh ingredients, time-honored culinary technique, and genuine hospitality.`,
    },
    healthcare: {
      tagline: `Compassionate, modern care with ${name}`,
      heroTitle: `Trusted care designed around your comfort and clarity`,
      heroFallback:
        "Our dedicated team combines evidence-based medicine with attentive, personalized support for every patient.",
      aboutLead: `At ${name}, every visit begins with listening. We focus on preventive care, transparent communication, and lasting wellness.`,
    },
    agency: {
      tagline: `Strategic digital craft by ${name}`,
      heroTitle: `Turning bold ideas into high-impact digital products`,
      heroFallback:
        "We partner with ambitious brands to design, build, and scale websites and software that drive real results.",
      aboutLead: `${name} blends strategic clarity, sharp visual design, and reliable engineering to help teams launch faster and grow with confidence.`,
    },
  };

  const preset = categoryCopy[info.category];

  return {
    businessName: name,
    tagline: preset.tagline,
    heroTitle: preset.heroTitle,
    heroDescription: description || preset.heroFallback,
    about: description
      ? `${preset.aboutLead} ${description}`
      : preset.aboutLead,
    services: buildMockServices(info.category, info.services, name),
    contact: {
      phone: info.phone?.trim() || undefined,
      email: info.email?.trim() || undefined,
      address: info.address?.trim() || undefined,
    },
  };
}

export async function generateWebsiteContent(
  businessInfo: BusinessInfo
): Promise<{ content: WebsiteContent; source: "api" | "mock" }> {
  try {
    const response = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(businessInfo),
    });
    if (response.ok) {
      const data = (await response.json()) as WebsiteContent;
      if (data && data.businessName && data.heroTitle) {
        return { content: data, source: "api" };
      }
    }
  } catch {
    // Fallback to mock AI generation when backend endpoint is unavailable
  }

  // Slight realistic delay in mock mode for smooth UX feedback
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    content: buildMockWebsiteContent(businessInfo),
    source: "mock",
  };
}

export function createNewProjectFromGeneration(
  businessInfo: BusinessInfo,
  websiteContent: WebsiteContent,
  selectedThemeId?: string
): WebsiteProject {
  const categoryThemes = getThemesByCategory(businessInfo.category);
  const fallbackThemeId = categoryThemes[0]?.id ?? "restaurant-bistro-noir";
  const now = new Date().toISOString();
  const slug =
    businessInfo.businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 24) || "project";

  return {
    id: `proj-${slug}-${Date.now().toString(36)}`,
    businessInfo,
    websiteContent,
    selectedThemeId: selectedThemeId || fallbackThemeId,
    createdAt: now,
    updatedAt: now,
  };
}
