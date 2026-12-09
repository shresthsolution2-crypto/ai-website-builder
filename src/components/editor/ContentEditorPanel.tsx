"use client";

import type { WebsiteContent } from "@/components/dashboard/types";

interface ContentEditorPanelProps {
  content: WebsiteContent;
  onChange: (nextContent: WebsiteContent) => void;
  onReset: () => void;
  hasUnsavedChanges: boolean;
}

export function ContentEditorPanel({
  content,
  onChange,
  onReset,
  hasUnsavedChanges,
}: ContentEditorPanelProps) {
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
    updateField("services", [
      ...content.services,
      {
        title: "New Service",
        description: "Describe how this offering helps your customers.",
      },
    ]);
  };

  const handleRemoveService = (index: number) => {
    updateField(
      "services",
      content.services.filter((_, idx) => idx !== index)
    );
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

      {/* Services */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Services ({content.services.length})
          </p>
          <button
            type="button"
            onClick={handleAddService}
            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800"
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
                <button
                  type="button"
                  onClick={() => handleRemoveService(index)}
                  className="text-[11px] font-semibold text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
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
