import React from "react";
import { websiteContentSchema } from "@/schemas/ai";
import { getAllThemes, getThemeById } from "@/themes";
import type { Theme, WebsiteContent } from "@/types/ai";

export interface WebsiteRendererProps {
  content: WebsiteContent;
  themeId: string;
  onThemeChange?: (themeId: string) => void;
  showThemeSwitcher?: boolean;
}

export function WebsiteRenderer({
  content,
  themeId,
  onThemeChange,
  showThemeSwitcher = false,
}: WebsiteRendererProps) {
  const parsed = websiteContentSchema.safeParse(content);

  if (!parsed.success) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-800">
        <h2 className="text-lg font-semibold">Invalid Website Content</h2>
        <p className="mt-1 text-sm">
          The provided website content failed schema validation and cannot be rendered.
        </p>
      </div>
    );
  }

  const data = parsed.data;
  const allThemes = getAllThemes();
  const theme: Theme = getThemeById(themeId) ?? allThemes[0];
  const { palette, typography, layout } = theme.styles;

  const containerStyle: React.CSSProperties = {
    maxWidth: layout.containerMaxWidth,
    margin: "0 auto",
  };

  const heroAlign = layout.heroAlignment === "center" ? "text-center" : "text-left";

  return (
    <div
      style={{
        backgroundColor: palette.background,
        color: palette.text,
        fontFamily: typography.bodyFont,
        minHeight: "100%",
      }}
    >
      {showThemeSwitcher && onThemeChange && (
        <div
          style={{
            backgroundColor: palette.surfaceAlt,
            borderBottom: `1px solid ${palette.border}`,
            padding: "0.75rem 1.5rem",
          }}
        >
          <div
            style={containerStyle}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <span style={{ color: palette.mutedText }} className="text-sm font-medium">
              Active Theme: <strong style={{ color: palette.text }}>{theme.name}</strong>
            </span>
            <select
              aria-label="Select website theme"
              value={theme.id}
              onChange={(e) => onThemeChange(e.target.value)}
              style={{
                backgroundColor: palette.surface,
                color: palette.text,
                border: `1px solid ${palette.border}`,
                borderRadius: layout.buttonRadius,
              }}
              className="px-3 py-1.5 text-sm"
            >
              {allThemes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.category})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header
        style={{
          padding: layout.sectionPadding,
          backgroundColor: palette.surfaceAlt,
          borderBottom: `1px solid ${palette.border}`,
        }}
      >
        <div style={containerStyle} className={heroAlign}>
          <p
            style={{ color: palette.accent }}
            className="text-sm font-semibold uppercase tracking-wider"
          >
            {data.tagline}
          </p>
          <h1
            style={{
              fontFamily: typography.headingFont,
              fontSize: typography.heroSize,
              lineHeight: 1.15,
            }}
            className="mt-3 font-bold"
          >
            {data.heroTitle}
          </h1>
          <p
            style={{ color: palette.mutedText }}
            className={`mt-4 max-w-2xl text-lg ${
              layout.heroAlignment === "center" ? "mx-auto" : ""
            }`}
          >
            {data.heroDescription}
          </p>
          <div className="mt-8">
            <a
              href="#contact"
              style={{
                backgroundColor: palette.primary,
                color: palette.primaryText,
                borderRadius: layout.buttonRadius,
              }}
              className="inline-block px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              {data.cta.buttonText}
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section style={{ padding: layout.sectionPadding }}>
        <div style={containerStyle}>
          <h2
            style={{ fontFamily: typography.headingFont }}
            className="text-2xl font-bold"
          >
            About {data.businessName}
          </h2>
          <p
            style={{ color: palette.mutedText }}
            className="mt-4 max-w-3xl text-base leading-relaxed"
          >
            {data.about}
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section
        style={{
          padding: layout.sectionPadding,
          backgroundColor: palette.surfaceAlt,
        }}
      >
        <div style={containerStyle}>
          <h2
            style={{ fontFamily: typography.headingFont }}
            className="text-2xl font-bold"
          >
            Our Services
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.services.map((service, index) => (
              <div
                key={`${service.title}-${index}`}
                style={{
                  backgroundColor: palette.surface,
                  border: `1px solid ${palette.border}`,
                  borderRadius: layout.cardRadius,
                }}
                className="p-6"
              >
                <h3
                  style={{ fontFamily: typography.headingFont }}
                  className="text-lg font-semibold"
                >
                  {service.title}
                </h3>
                <p style={{ color: palette.mutedText }} className="mt-2 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: layout.sectionPadding }}>
        <div style={containerStyle}>
          <h2
            style={{ fontFamily: typography.headingFont }}
            className="text-2xl font-bold"
          >
            Why Choose Us
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.features.map((feature, index) => (
              <div
                key={`${feature.title}-${index}`}
                style={{
                  backgroundColor: palette.surface,
                  border: `1px solid ${palette.border}`,
                  borderRadius: layout.cardRadius,
                }}
                className="p-6"
              >
                <h3
                  style={{ color: palette.accent, fontFamily: typography.headingFont }}
                  className="text-base font-semibold"
                >
                  {feature.title}
                </h3>
                <p style={{ color: palette.mutedText }} className="mt-2 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        style={{
          padding: layout.sectionPadding,
          backgroundColor: palette.surfaceAlt,
        }}
      >
        <div style={containerStyle}>
          <h2
            style={{ fontFamily: typography.headingFont }}
            className="text-2xl font-bold"
          >
            What Clients Say
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {data.testimonials.map((item, index) => (
              <blockquote
                key={`${item.author}-${index}`}
                style={{
                  backgroundColor: palette.surface,
                  border: `1px solid ${palette.border}`,
                  borderRadius: layout.cardRadius,
                }}
                className="p-6"
              >
                <p className="text-base italic">&ldquo;{item.quote}&rdquo;</p>
                <footer style={{ color: palette.mutedText }} className="mt-3 text-sm">
                  <strong style={{ color: palette.text }}>{item.author}</strong>
                  {item.role ? ` — ${item.role}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action & Contact Footer */}
      <footer
        id="contact"
        style={{
          padding: layout.sectionPadding,
          borderTop: `1px solid ${palette.border}`,
        }}
      >
        <div style={containerStyle} className="grid gap-8 md:grid-cols-2">
          <div>
            <h2
              style={{ fontFamily: typography.headingFont }}
              className="text-2xl font-bold"
            >
              {data.cta.heading}
            </h2>
            <p style={{ color: palette.mutedText }} className="mt-2 text-base">
              {data.cta.description}
            </p>
            <button
              type="button"
              style={{
                backgroundColor: palette.primary,
                color: palette.primaryText,
                borderRadius: layout.buttonRadius,
              }}
              className="mt-5 px-6 py-2.5 text-sm font-semibold"
            >
              {data.cta.buttonText}
            </button>
          </div>
          <div
            style={{
              backgroundColor: palette.surface,
              border: `1px solid ${palette.border}`,
              borderRadius: layout.cardRadius,
            }}
            className="p-6 text-sm"
          >
            <h3
              style={{ fontFamily: typography.headingFont }}
              className="text-base font-semibold"
            >
              Contact {data.businessName}
            </h3>
            <ul style={{ color: palette.mutedText }} className="mt-3 space-y-2">
              {data.contact.phone && <li>Phone: {data.contact.phone}</li>}
              {data.contact.email && <li>Email: {data.contact.email}</li>}
              {data.contact.address && <li>Address: {data.contact.address}</li>}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
