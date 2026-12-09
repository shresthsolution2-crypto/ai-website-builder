import type { Theme } from "@/types/ai";

export const WEBSITE_THEMES: Theme[] = [
  // Restaurant Themes (2)
  {
    id: "restaurant-bistro-warm",
    name: "Warm Bistro",
    category: "restaurant",
    description:
      "Inviting terracotta and cream palette with classic serif headings for cozy dining.",
    styles: {
      palette: {
        background: "#FFFBF5",
        surface: "#FFFFFF",
        surfaceAlt: "#F7EFE5",
        primary: "#B45309",
        primaryText: "#FFFFFF",
        accent: "#D97706",
        text: "#292524",
        mutedText: "#78716C",
        border: "#E7E5E4",
      },
      typography: {
        headingFont: "Georgia, Cambria, 'Times New Roman', serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2.25rem, 4vw, 3.5rem)",
      },
      layout: {
        containerMaxWidth: "1120px",
        sectionPadding: "4rem 1.5rem",
        cardRadius: "0.75rem",
        buttonRadius: "9999px",
        heroAlignment: "center",
      },
    },
  },
  {
    id: "restaurant-modern-slate",
    name: "Noir Kitchen",
    category: "restaurant",
    description:
      "Sleek dark charcoal aesthetic with warm gold accents for upscale dining.",
    styles: {
      palette: {
        background: "#111827",
        surface: "#1F2937",
        surfaceAlt: "#0F172A",
        primary: "#F59E0B",
        primaryText: "#111827",
        accent: "#FBBF24",
        text: "#F9FAFB",
        mutedText: "#9CA3AF",
        border: "#374151",
      },
      typography: {
        headingFont: "system-ui, -apple-system, sans-serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2.25rem, 4vw, 3.5rem)",
      },
      layout: {
        containerMaxWidth: "1160px",
        sectionPadding: "4.5rem 1.5rem",
        cardRadius: "0.5rem",
        buttonRadius: "0.375rem",
        heroAlignment: "left",
      },
    },
  },

  // Healthcare Themes (2)
  {
    id: "healthcare-calm-care",
    name: "Calm Care",
    category: "healthcare",
    description:
      "Soft teal and clean white surfaces designed to inspire trust and comfort.",
    styles: {
      palette: {
        background: "#F8FAFC",
        surface: "#FFFFFF",
        surfaceAlt: "#ECFEFF",
        primary: "#0D9488",
        primaryText: "#FFFFFF",
        accent: "#14B8A6",
        text: "#0F172A",
        mutedText: "#475569",
        border: "#E2E8F0",
      },
      typography: {
        headingFont: "system-ui, -apple-system, sans-serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2rem, 3.8vw, 3.25rem)",
      },
      layout: {
        containerMaxWidth: "1140px",
        sectionPadding: "4rem 1.5rem",
        cardRadius: "1rem",
        buttonRadius: "0.5rem",
        heroAlignment: "left",
      },
    },
  },
  {
    id: "healthcare-clinical-pro",
    name: "Clinical Pro",
    category: "healthcare",
    description:
      "Crisp medical blue palette with structured cards for modern clinics and practices.",
    styles: {
      palette: {
        background: "#FFFFFF",
        surface: "#F8FAFC",
        surfaceAlt: "#EFF6FF",
        primary: "#1D4ED8",
        primaryText: "#FFFFFF",
        accent: "#3B82F6",
        text: "#1E293B",
        mutedText: "#64748B",
        border: "#CBD5E1",
      },
      typography: {
        headingFont: "system-ui, -apple-system, sans-serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2rem, 3.8vw, 3.25rem)",
      },
      layout: {
        containerMaxWidth: "1180px",
        sectionPadding: "4rem 1.5rem",
        cardRadius: "0.5rem",
        buttonRadius: "0.375rem",
        heroAlignment: "center",
      },
    },
  },

  // Digital Agency Themes (2)
  {
    id: "agency-bold-studio",
    name: "Bold Studio",
    category: "agency",
    description:
      "High-contrast indigo and violet palette for creative and digital agencies.",
    styles: {
      palette: {
        background: "#09090B",
        surface: "#18181B",
        surfaceAlt: "#1E1B4B",
        primary: "#6366F1",
        primaryText: "#FFFFFF",
        accent: "#818CF8",
        text: "#FAFAFA",
        mutedText: "#A1A1AA",
        border: "#27272A",
      },
      typography: {
        headingFont: "system-ui, -apple-system, sans-serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2.5rem, 4.5vw, 4rem)",
      },
      layout: {
        containerMaxWidth: "1200px",
        sectionPadding: "4.5rem 1.5rem",
        cardRadius: "0.75rem",
        buttonRadius: "0.5rem",
        heroAlignment: "left",
      },
    },
  },
  {
    id: "agency-minimal-grid",
    name: "Minimal Grid",
    category: "agency",
    description:
      "Clean monochrome editorial layout with sharp borders and focused typography.",
    styles: {
      palette: {
        background: "#FFFFFF",
        surface: "#FAFAFA",
        surfaceAlt: "#F4F4F5",
        primary: "#18181B",
        primaryText: "#FFFFFF",
        accent: "#52525B",
        text: "#18181B",
        mutedText: "#71717A",
        border: "#E4E4E7",
      },
      typography: {
        headingFont: "system-ui, -apple-system, sans-serif",
        bodyFont: "system-ui, -apple-system, sans-serif",
        heroSize: "clamp(2.25rem, 4vw, 3.5rem)",
      },
      layout: {
        containerMaxWidth: "1140px",
        sectionPadding: "4rem 1.5rem",
        cardRadius: "0.25rem",
        buttonRadius: "0.25rem",
        heroAlignment: "center",
      },
    },
  },
];
