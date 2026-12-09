"use client";

import { useState } from "react";
import type { WebsiteContent } from "@/components/dashboard/types";

interface ContentEditorPanelProps {
  content: WebsiteContent;
  onChange: (nextContent: WebsiteContent) => void;
  onReset: () => void;
  hasUnsavedChanges: boolean;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function ContentEditorPanel({
  content,
  onChange,
  onReset,
  hasUnsavedChanges,
}: ContentEditorPanelProps) {
  const [heroImageInput, setHeroImageInput] = useState(
    content.media.heroImage ?? ""
  );
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [mediaError, setMediaError] = useState<string | null>(null);

  const updateField = <K extends keyof WebsiteContent>(
    key: K,
    value: WebsiteContent[K]
  ) => {
    onChange({
      ...content,
      [key]: value,
    });
  };

  const updateContact = (
    key: keyof WebsiteContent["contact"],
    value: string
  ) => {
    onChange({
      ...content,
      contact: {
        ...content.contact,
        [key]: value || undefined,
      },
    });
  };

  const updateService = (
    index: number,
    key: "title" | "description",
    value: string
  ) => {
    const nextServices = content.services.map((service, idx) =>
      idx === index ? { ...service, [key]: value } : service
    );
    updateField("services", nextServices);
  };

  const handleAddService = () => {
    if (content.services.length >= 12) return;
    updateField("services", [
      ...content.services,
      {
        title: "New Service",
        description: "Describe how this offering helps your customers.",
      },
    ]);
  };

  const handleRemoveService = (index: number) => {
    // Shared schema requires at least 1 service item
    if (content.services.length <= 1) return;
    updateField(
      "services",
      content.services.filter((_, idx) => idx !== index)
    );
  };

  const handleHeroImageChange = (value: string) => {
    setHeroImageInput(value);
    const trimmed = value.trim();
    if (!trimmed) {
      setMediaError(null);
      updateField("media", {
        ...content.media,
        heroImage: undefined,
      });
      return;
    }
    if (!isValidHttpUrl(trimmed)) {
      setMediaError("Hero image must be a valid http:// or https:// URL.");
      return;
    }
    setMediaError(null);
    updateField("media", {
      ...content.media,
      heroImage: trimmed,
    });
  };

  const handleAddGalleryImage = () => {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    if (!isValidHttpUrl(trimmed)) {
      setMediaError("Gallery image must be a valid http:// or https:// URL.");
      return;
    }
    if (content.media.galleryImages.length >= 12) {
      setMediaError("Maximum 12 gallery images allowed.");
      return;
    }
    if (!content.media.galleryImages.includes(trimmed)) {
      updateField("media", {
        ...content.media,
        galleryImages: [...content.media.galleryImages, trimmed],
      });
    }
    setGalleryUrlInput("");
    setMediaError(null);
  };

  const handleRemoveGalleryImage = (index: number) => {
    updateField("media", {
      ...content.media,
      galleryImages: content.media.galleryImages.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Edit Website Text
          </h3>
          <p className="text-xs text-slate-500">
            Updates appear instantly in the live preview.
          </p>
        </div>
        {hasUnsavedChanges && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
          >
            Reset
          </button>
        )}
      </div>

      {/* Brand & Hero */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Brand & Hero
        </p>

        <div>
          <label
            htmlFor="edit-businessName"
            className="block text-xs font-semibold text-slate-700"
          >
            Business Name
          </label>
          <input
            id="edit-businessName"
            type="text"
            value={content.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="edit-tagline"
            className="block text-xs font-semibold text-slate-700"
          >
            Tagline
          </label>
          <input
            id="edit-tagline"
            type="text"
            value={content.tagline}
            onChange={(e) => updateField("tagline", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="edit-heroTitle"
            className="block text-xs font-semibold text-slate-700"
          >
            Hero Headline
          </label>
          <input
            id="edit-heroTitle"
            type="text"
            value={content.heroTitle}
            onChange={(e) => updateField("heroTitle", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="edit-heroDescription"
            className="block text-xs font-semibold text-slate-700"
          >
            Hero Description
          </label>
          <textarea
            id="edit-heroDescription"
            rows={3}
            value={content.heroDescription}
            onChange={(e) => updateField("heroDescription", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="edit-ctaText"
            className="block text-xs font-semibold text-slate-700"
          >
            Primary CTA Button Text
          </label>
          <input
            id="edit-ctaText"
            type="text"
            maxLength={60}
            value={content.ctaText}
            onChange={(e) => updateField("ctaText", e.target.value)}
            placeholder="e.g., Reserve a Table"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* About */}
      <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <label
          htmlFor="edit-about"
          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          About Section
        </label>
        <textarea
          id="edit-about"
          rows={4}
          value={content.about}
          onChange={(e) => updateField("about", e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* Services (min 1, max 12) */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Services ({content.services.length}/12)
          </p>
          <button
            type="button"
            disabled={content.services.length >= 12}
            onClick={handleAddService}
            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
          >
            + Add Service
          </button>
        </div>

        <div className="space-y-3">
          {content.services.map((service, index) => (
            <div
              key={index}
              className="space-y-2 rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500">
                  Service #{index + 1}
                </span>
                {content.services.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => handleRemoveService(index)}
                    className="text-[11px] font-semibold text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                ) : (
                  <span className="text-[10px] font-medium text-slate-400">
                    Min 1 required
                  </span>
                )}
              </div>
              <input
                type="text"
                aria-label={`Service ${index + 1} title`}
                value={service.title}
                onChange={(e) => updateService(index, "title", e.target.value)}
                placeholder="Service title"
                className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
              <textarea
                rows={2}
                aria-label={`Service ${index + 1} description`}
                value={service.description}
                onChange={(e) =>
                  updateService(index, "description", e.target.value)
                }
                placeholder="Service description"
                className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Media */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Media URLs (Optional)
        </p>

        <div>
          <label
            htmlFor="edit-heroImage"
            className="block text-xs font-semibold text-slate-700"
          >
            Hero Image URL
          </label>
          <input
            id="edit-heroImage"
            type="url"
            value={heroImageInput}
            onChange={(e) => handleHeroImageChange(e.target.value)}
            placeholder="https://example.com/hero.jpg"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="edit-galleryImage"
            className="block text-xs font-semibold text-slate-700"
          >
            Gallery Images ({content.media.galleryImages.length}/12)
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="edit-galleryImage"
              type="url"
              value={galleryUrlInput}
              onChange={(e) => setGalleryUrlInput(e.target.value)}
              placeholder="https://example.com/gallery.jpg"
              className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddGalleryImage}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Add
            </button>
          </div>

          {mediaError && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {mediaError}
            </p>
          )}

          {content.media.galleryImages.length > 0 && (
            <ul className="mt-2 space-y-1">
              {content.media.galleryImages.map((url, idx) => (
                <li
                  key={`${url}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-600"
                >
                  <span className="truncate">{url}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveGalleryImage(idx)}
                    className="shrink-0 font-semibold text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Contact */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Contact Details
        </p>

        <div>
          <label
            htmlFor="edit-phone"
            className="block text-xs font-semibold text-slate-700"
          >
            Phone
          </label>
          <input
            id="edit-phone"
            type="tel"
            value={content.contact.phone ?? ""}
            onChange={(e) => updateContact("phone", e.target.value)}
            placeholder="(555) 123-4567"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="edit-email"
            className="block text-xs font-semibold text-slate-700"
          >
            Email
          </label>
          <input
            id="edit-email"
            type="email"
            value={content.contact.email ?? ""}
            onChange={(e) => updateContact("email", e.target.value)}
            placeholder="hello@business.com"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="edit-address"
            className="block text-xs font-semibold text-slate-700"
          >
            Address
          </label>
          <input
            id="edit-address"
            type="text"
            value={content.contact.address ?? ""}
            onChange={(e) => updateContact("address", e.target.value)}
            placeholder="123 Main St, City"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
