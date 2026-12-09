export type BusinessCategory = "restaurant" | "healthcare" | "agency";

export interface BusinessInfo {
  businessName: string;
  category: BusinessCategory;
  description: string;
  phone?: string;
  email?: string;
  address?: string;
  services?: string[];
  images?: string[];
}

export interface WebsiteContent {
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

export interface Theme {
  id: string;
  name: string;
  category: BusinessCategory;
  description: string;
  previewImage?: string;
}

export interface WebsiteProject {
  id: string;
  businessInfo: BusinessInfo;
  websiteContent: WebsiteContent;
  selectedThemeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryMeta {
  value: BusinessCategory;
  label: string;
  shortLabel: string;
  description: string;
  sampleServices: string[];
}

export const BUSINESS_CATEGORIES: CategoryMeta[] = [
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
    description: "Medical clinics, dental practices, wellness centers, and specialists.",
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
    description: "Design studios, software agencies, marketing teams, and consultancies.",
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
    BUSINESS_CATEGORIES.find((item) => item.value === category)?.shortLabel ??
    category
  );
}
