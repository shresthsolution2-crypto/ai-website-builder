import { z } from "zod";

export const businessCategorySchema = z.enum([
  "restaurant",
  "healthcare",
  "agency",
]);

export const businessInfoSchema = z.object({
  businessName: z.string().trim().min(1, "Business name is required"),
  category: businessCategorySchema,
  description: z.string().trim().min(1, "Description is required"),
  phone: z.string().trim().optional(),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  address: z.string().trim().optional(),
  services: z.array(z.string().trim().min(1)).optional(),
  images: z.array(z.string().trim().min(1)).optional(),
});

export const categoryAnalysisInputSchema = z.object({
  businessName: z.string().trim().min(1, "Business name is required"),
  description: z.string().trim().min(1, "Description is required"),
});

export const categoryAnalysisResultSchema = z.object({
  category: businessCategorySchema,
  confidence: z.number().min(0).max(1),
  reasoning: z.string().trim().min(1),
  suggestedKeywords: z.array(z.string().trim().min(1)).min(1),
});

export const serviceItemSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
});

export const featureItemSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
});

export const testimonialItemSchema = z.object({
  author: z.string().trim().min(1),
  role: z.string().trim().optional(),
  quote: z.string().trim().min(1),
});

export const callToActionSchema = z.object({
  heading: z.string().trim().min(1),
  description: z.string().trim().min(1),
  buttonText: z.string().trim().min(1),
});

export const contactDetailsSchema = z.object({
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
  address: z.string().trim().optional(),
});

export const websiteContentSchema = z.object({
  businessName: z.string().trim().min(1),
  tagline: z.string().trim().min(1),
  heroTitle: z.string().trim().min(1),
  heroDescription: z.string().trim().min(1),
  about: z.string().trim().min(1),
  services: z.array(serviceItemSchema).min(1),
  features: z.array(featureItemSchema).min(1),
  testimonials: z.array(testimonialItemSchema).min(1),
  cta: callToActionSchema,
  contact: contactDetailsSchema,
});
