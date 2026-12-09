"use client";

import { useState } from "react";
import {
  getCategoryLabel,
  type ThemeId,
  type WebsiteContent,
  type WebsiteRendererProps,
} from "@/components/dashboard/types";
import {
  getThemeById,
  getThemeTokens,
} from "@/components/themes/theme-catalog";

export type PreviewDevice = "desktop" | "tablet" | "mobile";

interface WebsitePreviewCanvasProps {
  themeId: ThemeId;
  content: WebsiteContent;
  device: PreviewDevice;
  className?: string;
}

function SafePreviewImage({
  src,
  alt,
  heightClass = "h-44",
}: {
  src: string;
  alt: string;
  heightClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex ${heightClass} items-center justify-center rounded-xl border border-dashed border-current/20 px-4 text-center text-xs opacity-70`}
      >
        Image unavailable ({alt})
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${heightClass} w-full rounded-xl object-cover shadow-sm`}
    />
  );
}

/**
 * Temporary frontend preview adapter implementing the shared `WebsiteRendererProps`
 * contract (`@/types/renderer`) until the AI/Themes developer's renderer is merged.
 */
export function TemporaryWebsiteRendererAdapter({
  themeId,
  content,
  className = "",
  isCompactViewport = false,
}: WebsiteRendererProps & { isCompactViewport?: boolean }) {
  const theme = getThemeById(themeId);
  const tokens = getThemeTokens(theme.id);
  const { palette } = tokens;

  const fontHeadingClass =
    tokens.fontStyle === "serif" ? "font-serif" : "font-sans";

  const ctaLabel =
    content.ctaText.trim() ||
    (theme.category === "restaurant"
      ? "Reserve a Table"
      : theme.category === "healthcare"
        ? "Book Appointment"
        : "Start a Project");

  const servicesHeading =
    theme.category === "restaurant"
      ? "Featured Experiences & Menu"
      : theme.category === "healthcare"
        ? "Care & Clinical Services"
        : "Capabilities & Services";

  const heroImage = content.media.heroImage;
  const galleryImages = content.media.galleryImages;

  return (
    <div className={`${palette.pageBg} ${palette.bodyText} ${className}`}>
      {/* Site Header */}
      <header className={`border-b ${palette.cardBorder} ${palette.surfaceBg}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <p
              className={`truncate text-base font-bold sm:text-lg ${palette.headingText} ${fontHeadingClass}`}
            >
              {content.businessName || "Business Name"}
            </p>
          </div>

          {!isCompactViewport && (
            <nav className="hidden items-center gap-6 text-xs font-medium sm:flex">
              <a href="#preview-about" className="hover:opacity-75">
                About
              </a>
              <a href="#preview-services" className="hover:opacity-75">
                Services
              </a>
              <a href="#preview-contact" className="hover:opacity-75">
                Contact
              </a>
            </nav>
          )}

          <a
            href="#preview-contact"
            className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90 ${palette.accentBg} ${palette.accentText}`}
          >
            {ctaLabel}
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${palette.heroBg} px-5 py-12 sm:px-8 sm:py-16`}>
        <div
          className={`mx-auto max-w-5xl ${
            heroImage && !isCompactViewport
              ? "grid grid-cols-1 items-center gap-8 md:grid-cols-12"
              : ""
          }`}
        >
          <div className={heroImage && !isCompactViewport ? "md:col-span-7" : "max-w-4xl"}>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${palette.accentBorder} ${palette.heroSubtext}`}
            >
              {content.tagline || `${getCategoryLabel(theme.category)} Showcase`}
            </span>
            <h1
              className={`mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-4xl ${palette.heroText} ${fontHeadingClass}`}
            >
              {content.heroTitle || "Your Compelling Hero Headline"}
            </h1>
            <p
              className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${palette.heroSubtext}`}
            >
              {content.heroDescription ||
                "Add a hero description in the editor panel to introduce your value proposition."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#preview-contact"
                className={`rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm transition-opacity hover:opacity-90 sm:text-sm ${palette.accentBg} ${palette.accentText}`}
              >
                {ctaLabel}
              </a>
              <a
                href="#preview-services"
                className={`rounded-xl border px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-80 sm:text-sm ${palette.accentBorder} ${palette.heroText}`}
              >
                Explore Offerings
              </a>
            </div>
          </div>

          {heroImage && (
            <div className={isCompactViewport ? "mt-6" : "md:col-span-5"}>
              <SafePreviewImage
                src={heroImage}
                alt={`${content.businessName} featured`}
                heightClass="h-56 sm:h-64"
              />
            </div>
          )}
        </div>
      </section>

      {/* Gallery Images */}
      {galleryImages.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pt-10 sm:px-8">
          <div
            className={`grid grid-cols-1 gap-4 ${
              isCompactViewport ? "" : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {galleryImages.map((imgUrl, idx) => (
              <SafePreviewImage
                key={`${imgUrl}-${idx}`}
                src={imgUrl}
                alt={`${content.businessName} gallery ${idx + 1}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* About Section */}
      <section
        id="preview-about"
        className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12"
      >
        <div
          className={`rounded-2xl border p-6 sm:p-8 ${palette.cardBg} ${palette.cardBorder}`}
        >
          <p
            className={`text-[11px] font-bold uppercase tracking-widest ${palette.mutedText}`}
          >
            About Us
          </p>
          <h2
            className={`mt-2 text-xl font-bold sm:text-2xl ${palette.headingText} ${fontHeadingClass}`}
          >
            Our Story & Approach
          </h2>
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${palette.bodyText}`}
          >
            {content.about ||
              "Share your business story, philosophy, and what clients can expect."}
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="preview-services"
        className="mx-auto max-w-5xl px-5 pb-12 sm:px-8"
      >
        <div className="mb-6">
          <p
            className={`text-[11px] font-bold uppercase tracking-widest ${palette.mutedText}`}
          >
            What We Offer
          </p>
          <h2
            className={`mt-1 text-xl font-bold sm:text-2xl ${palette.headingText} ${fontHeadingClass}`}
          >
            {servicesHeading}
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 ${
            isCompactViewport ? "" : "sm:grid-cols-2"
          }`}
        >
          {content.services.map((service, index) => (
            <div
              key={`${service.title}-${index}`}
              className={`rounded-2xl border p-5 transition-shadow ${palette.cardBg} ${palette.cardBorder}`}
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${palette.accentBg} ${palette.accentText}`}
              >
                {index + 1}
              </span>
              <h3
                className={`mt-3 text-base font-bold ${palette.headingText} ${fontHeadingClass}`}
              >
                {service.title || `Service ${index + 1}`}
              </h3>
              <p className={`mt-1.5 text-sm leading-relaxed ${palette.bodyText}`}>
                {service.description ||
                  "Describe what is included in this service."}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Footer */}
      <footer
        id="preview-contact"
        className={`${palette.footerBg} ${palette.footerText} px-5 py-10 sm:px-8`}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-white">
              {content.businessName || "Business Name"}
            </h3>
            <p className="mt-1 max-w-xs text-xs opacity-80">{content.tagline}</p>
          </div>

          <div className="space-y-1.5 text-xs">
            <p className="font-semibold uppercase tracking-wider text-white/90">
              Contact Information
            </p>
            {content.contact.phone && <p>Phone: {content.contact.phone}</p>}
            {content.contact.email && <p>Email: {content.contact.email}</p>}
            {content.contact.address && (
              <p>Address: {content.contact.address}</p>
            )}
            {!content.contact.phone &&
              !content.contact.email &&
              !content.contact.address && (
                <p className="opacity-70">
                  Add phone, email, or address in the editor.
                </p>
              )}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-5xl border-t border-white/10 pt-4 text-[11px] opacity-70">
          © {new Date().getFullYear()} {content.businessName || "Business"}. Built
          with SiteCraft AI · Theme: {theme.name}
        </div>
      </footer>
    </div>
  );
}

export function WebsitePreviewCanvas({
  themeId,
  content,
  device,
  className = "",
}: WebsitePreviewCanvasProps) {
  const theme = getThemeById(themeId);
  const frameWidthClass =
    device === "mobile"
      ? "max-w-[390px]"
      : device === "tablet"
        ? "max-w-[768px]"
        : "max-w-full";

  return (
    <div className={`flex w-full justify-center ${className}`}>
      <div
        className={`w-full ${frameWidthClass} overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lg transition-all duration-200`}
      >
        {/* Simulated Browser Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="mx-4 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] font-medium text-slate-500">
            https://
            {(content.businessName || "your-business")
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "") || "preview"}
            .sitecraft.app
          </div>
          <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:inline">
            {theme.name}
          </span>
        </div>

        <TemporaryWebsiteRendererAdapter
          themeId={theme.id}
          content={content}
          isCompactViewport={device === "mobile"}
        />
      </div>
    </div>
  );
}
