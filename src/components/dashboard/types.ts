import type { BusinessCategory } from "@/types/website";

export type {
  ApiErrorCode,
  ApiErrorResponse,
  BusinessCategory,
  BusinessInfo,
  CategorySource,
  CreateProjectInput,
  GenerateContentRequest,
  GenerateContentResponse,
  ProjectStatus,
  Theme,
  ThemeId,
  ThemeMetadata,
  UpdateProjectInput,
  WebsiteContact,
  WebsiteContent,
  WebsiteMedia,
  WebsiteProject,
  WebsiteServiceItem,
} from "@/types/website";

export type {
  ThemeComponentProps,
  WebsiteRendererProps,
} from "@/types/renderer";

export interface CategoryMeta {
  value: BusinessCategory;
  label: string;
  shortLabel: string;
  description: string;
  sampleServices: string[];
}

export const CATEGORY_META_LIST: CategoryMeta[] = [
  {
    value: "restaurant",
    label: "Restaurant & Culinary",
    shortLabel: "Restaurant",
    description: "Cafes, bistros, fine dining, bakeries, and catering brands.",
    sampleServices: [
      "Seasonal Tasting Menu",
      "Private Dining & Events",
      "Artisanal Craft Cocktails",
      "Chef's Table Experience",
    ],
  },
  {
    value: "healthcare",
    label: "Healthcare & Clinic",
    shortLabel: "Healthcare",
    description:
      "Medical clinics, dental practices, wellness centers, and specialists.",
    sampleServices: [
      "Comprehensive Health Checkups",
      "Same-Day Urgent Care",
      "Telehealth Consultations",
      "Preventive Wellness Plans",
    ],
  },
  {
    value: "agency",
    label: "Digital Agency & Studio",
    shortLabel: "Digital Agency",
    description:
      "Design studios, software agencies, marketing teams, and consultancies.",
    sampleServices: [
      "Brand Strategy & Identity",
      "Web & Product Design",
      "Full-Stack Engineering",
      "Growth & Conversion Optimization",
    ],
  },
];

export function getCategoryLabel(category: BusinessCategory): string {
  return (
    CATEGORY_META_LIST.find((item) => item.value === category)?.shortLabel ??
    category
  );
}
