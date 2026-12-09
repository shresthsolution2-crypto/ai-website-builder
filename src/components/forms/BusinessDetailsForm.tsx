"use client";

import { useState } from "react";
import { detectBusinessCategoryMock } from "@/components/dashboard/project-store";
import {
  CATEGORY_META_LIST,
  type BusinessCategory,
  type BusinessInfo,
} from "@/components/dashboard/types";

interface BusinessDetailsFormProps {
  initialValue?: BusinessInfo;
  isGenerating: boolean;
  onSubmit: (info: BusinessInfo) => void;
}

const SAMPLE_PRESETS: Record<BusinessCategory, BusinessInfo> = {
  restaurant: {
    businessName: "Saffron & Stone Kitchen",
    category: "restaurant",
    description:
      "Neighborhood wood-fired kitchen serving seasonal coastal dishes, handmade pasta, and natural wines in a cozy dining room.",
    phone: "(512) 555-0182",
    email: "hello@saffronandstone.com",
    address: "814 South Congress Ave, Austin, TX",
    services: [
      "Seasonal Tasting Menu",
      "Wood-Fired Entrees",
      "Weekend Brunch",
      "Private Event Catering",
    ],
    images: [],
  },
  healthcare: {
    businessName: "Oakridge Dental & Wellness",
    category: "healthcare",
    description:
      "Gentle family dentistry, cosmetic care, and preventive oral wellness using modern low-stress diagnostics.",
    phone: "(303) 555-0136",
    email: "appointments@oakridgedental.org",
    address: "2450 Pearl St, Suite 210, Boulder, CO",
    services: [
      "Preventive Exams & Cleanings",
      "Cosmetic Whitening & Veneers",
      "Same-Day Emergency Care",
      "Clear Aligner Orthodontics",
    ],
    images: [],
  },
  agency: {
    businessName: "Vertex Digital Studio",
    category: "agency",
    description:
      "Boutique product design and Next.js engineering agency helping B2B SaaS teams launch conversion-focused web experiences.",
    phone: "(212) 555-0199",
    email: "team@vertexdigital.io",
    address: "110 Crosby St, Floor 4, New York, NY",
    services: [
      "Brand & Positioning Strategy",
      "SaaS UX/UI Design",
      "Full-Stack Web Engineering",
      "Conversion Optimization",
    ],
    images: [],
  },
};

export function BusinessDetailsForm({
  initialValue,
  isGenerating,
  onSubmit,
}: BusinessDetailsFormProps) {
  const [businessName, setBusinessName] = useState(
    initialValue?.businessName ?? ""
  );
  const [category, setCategory] = useState<BusinessCategory | undefined>(
    initialValue?.category
  );
  const [description, setDescription] = useState(
    initialValue?.description ?? ""
  );
  const [phone, setPhone] = useState(initialValue?.phone ?? "");
  const [email, setEmail] = useState(initialValue?.email ?? "");
  const [address, setAddress] = useState(initialValue?.address ?? "");
  const [services, setServices] = useState<string[]>(
    initialValue?.services ?? []
  );
  const [serviceInput, setServiceInput] = useState("");
  const [images, setImages] = useState<string[]>(initialValue?.images ?? []);
  const [imageInput, setImageInput] = useState("");
  const [detectedMessage, setDetectedMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    businessName?: string;
    description?: string;
    email?: string;
    imageInput?: string;
  }>({});

  const activeCategoryMeta =
    CATEGORY_META_LIST.find((item) => item.value === category) ??
    CATEGORY_META_LIST[0];

  const handleLoadPreset = (presetCategory: BusinessCategory) => {
    const preset = SAMPLE_PRESETS[presetCategory];
    setBusinessName(preset.businessName);
    setCategory(preset.category);
    setDescription(preset.description);
    setPhone(preset.phone ?? "");
    setEmail(preset.email ?? "");
    setAddress(preset.address ?? "");
    setServices(preset.services ?? []);
    setImages(preset.images ?? []);
    setErrors({});
    setDetectedMessage(null);
  };

  const handleAutoDetectCategory = () => {
    if (!businessName.trim() && !description.trim()) {
      setDetectedMessage(
        "Enter a business name or description first to detect its category."
      );
      return;
    }
    const detected = detectBusinessCategoryMock(businessName, description);
    setCategory(detected);
    const label =
      CATEGORY_META_LIST.find((item) => item.value === detected)?.shortLabel ??
      detected;
    setDetectedMessage(`AI suggestion: ${label} (you can change this anytime).`);
  };

  const handleAddService = (value?: string) => {
    const next = (value ?? serviceInput).trim();
    if (!next) return;
    if (!services.includes(next)) {
      setServices((prev) => [...prev, next]);
    }
    if (!value) {
      setServiceInput("");
    }
  };

  const handleRemoveService = (index: number) => {
    setServices((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleAddImage = () => {
    const trimmed = imageInput.trim();
    if (!trimmed) return;
    try {
      const url = new URL(trimmed);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        setErrors((prev) => ({
          ...prev,
          imageInput: "Please enter a valid http:// or https:// image URL.",
        }));
        return;
      }
    } catch {
      setErrors((prev) => ({
        ...prev,
        imageInput: "Please enter a valid image URL.",
      }));
      return;
    }

    if (!images.includes(trimmed)) {
      setImages((prev) => [...prev, trimmed]);
    }
    setImageInput("");
    setErrors((prev) => ({ ...prev, imageInput: undefined }));
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!businessName.trim()) {
      nextErrors.businessName = "Business name is required.";
    }
    if (description.trim().length < 10) {
      nextErrors.description =
        "Please write at least 10 characters describing your business.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit({
      businessName: businessName.trim(),
      ...(category ? { category } : {}),
      description: description.trim(),
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      services: services.length > 0 ? services.slice(0, 20) : undefined,
      images: images.length > 0 ? images.slice(0, 12) : undefined,
    });
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      {/* Quick-fill Samples for Fast Testing */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-800">
            Quick Start with Sample Data
          </p>
          <p className="text-xs text-slate-500">
            Load realistic details for any MVP category in one click.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_META_LIST.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => handleLoadPreset(item.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              {item.shortLabel} Sample
            </button>
          ))}
        </div>
      </div>

      {/* Business Name & Description */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-semibold text-slate-900"
          >
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            id="businessName"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g., Saffron & Stone Kitchen"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.businessName && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.businessName}
            </p>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="businessDescription"
              className="block text-sm font-semibold text-slate-900"
            >
              Business Description <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={handleAutoDetectCategory}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Auto-detect Category
            </button>
          </div>
          <textarea
            id="businessDescription"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what your business offers, who you serve, and what makes your experience unique..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.description && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.description}
            </p>
          )}
          {detectedMessage && (
            <p className="mt-1 text-xs font-medium text-indigo-600">
              {detectedMessage}
            </p>
          )}
        </div>
      </div>

      {/* Category Selection */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="block text-sm font-semibold text-slate-900">
            Business Category (Optional)
          </span>
          <button
            type="button"
            onClick={() => {
              setCategory(undefined);
              setDetectedMessage(
                "AI will automatically detect your category when generating content."
              );
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              category === undefined
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {category === undefined
              ? "✓ AI Auto-Detect Active"
              : "Let AI Auto-Detect"}
          </button>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          Pick a category explicitly or leave it on AI Auto-Detect (you remain
          in full control of theme selection).
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CATEGORY_META_LIST.map((item) => {
            const active = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setCategory(item.value)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {item.shortLabel}
                  </span>
                  <span
                    className={`h-3.5 w-3.5 rounded-full border ${
                      active
                        ? "border-indigo-600 bg-indigo-600"
                        : "border-slate-300 bg-white"
                    }`}
                  />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Builder */}
      <div>
        <label
          htmlFor="serviceInput"
          className="block text-sm font-semibold text-slate-900"
        >
          Key Services or Offerings (Optional)
        </label>
        <p className="mt-0.5 text-xs text-slate-500">
          Add services to highlight on your generated website, or tap suggested
          chips below.
        </p>

        <div className="mt-2 flex gap-2">
          <input
            id="serviceInput"
            type="text"
            value={serviceInput}
            onChange={(e) => setServiceInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddService();
              }
            }}
            placeholder="e.g., Seasonal Tasting Menu"
            className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="button"
            onClick={() => handleAddService()}
            className="rounded-xl border border-slate-200 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Add
          </button>
        </div>

        {/* Suggested Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {activeCategoryMeta.sampleServices.map((sample) => {
            const added = services.includes(sample);
            return (
              <button
                key={sample}
                type="button"
                disabled={added}
                onClick={() => handleAddService(sample)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  added
                    ? "bg-emerald-50 text-emerald-700"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {added ? `✓ ${sample}` : `+ ${sample}`}
              </button>
            );
          })}
        </div>

        {services.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {services.map((service, index) => (
              <span
                key={`${service}-${index}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800"
              >
                {service}
                <button
                  type="button"
                  onClick={() => handleRemoveService(index)}
                  aria-label={`Remove ${service}`}
                  className="text-indigo-500 hover:text-indigo-900"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Contact Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="businessPhone"
            className="block text-xs font-semibold text-slate-700"
          >
            Phone (Optional)
          </label>
          <input
            id="businessPhone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 123-4567"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold text-slate-700"
          >
            Email (Optional)
          </label>
          <input
            id="businessEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hello@business.com"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessAddress"
            className="block text-xs font-semibold text-slate-700"
          >
            Address (Optional)
          </label>
          <input
            id="businessAddress"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main St, City"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Optional Image URLs */}
      <div>
        <label
          htmlFor="imageUrlInput"
          className="block text-sm font-semibold text-slate-900"
        >
          Business Image URLs (Optional)
        </label>
        <p className="mt-0.5 text-xs text-slate-500">
          Add public image URLs to include in your website gallery.
        </p>
        <div className="mt-2 flex gap-2">
          <input
            id="imageUrlInput"
            type="url"
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="button"
            onClick={handleAddImage}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Add URL
          </button>
        </div>
        {errors.imageInput && (
          <p className="mt-1 text-xs font-medium text-red-600">
            {errors.imageInput}
          </p>
        )}

        {images.length > 0 && (
          <ul className="mt-2.5 space-y-1.5">
            {images.map((url, index) => (
              <li
                key={`${url}-${index}`}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
              >
                <span className="truncate">{url}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="shrink-0 font-semibold text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Submit */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          AI generates structured JSON content only—never executable code.
        </p>
        <button
          type="submit"
          disabled={isGenerating}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating Website Content...
            </>
          ) : (
            "Generate Website Content →"
          )}
        </button>
      </div>
    </form>
  );
}
