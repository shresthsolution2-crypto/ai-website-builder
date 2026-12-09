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

export interface CategoryAnalysisInput {
  businessName: string;
  description: string;
}

export interface CategoryAnalysisResult {
  category: BusinessCategory;
  confidence: number;
  reasoning: string;
  suggestedKeywords: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface TestimonialItem {
  author: string;
  role?: string;
  quote: string;
}

export interface CallToAction {
  heading: string;
  description: string;
  buttonText: string;
}

export interface ContactDetails {
  phone?: string;
  email?: string;
  address?: string;
}

export interface WebsiteContent {
  businessName: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  about: string;
  services: ServiceItem[];
  features: FeatureItem[];
  testimonials: TestimonialItem[];
  cta: CallToAction;
  contact: ContactDetails;
}

export interface ThemeStyles {
  palette: {
    background: string;
    surface: string;
    surfaceAlt: string;
    primary: string;
    primaryText: string;
    accent: string;
    text: string;
    mutedText: string;
    border: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    heroSize: string;
  };
  layout: {
    containerMaxWidth: string;
    sectionPadding: string;
    cardRadius: string;
    buttonRadius: string;
    heroAlignment: "left" | "center";
  };
}

export interface Theme {
  id: string;
  name: string;
  category: BusinessCategory;
  description: string;
  previewImage?: string;
  styles: ThemeStyles;
}
