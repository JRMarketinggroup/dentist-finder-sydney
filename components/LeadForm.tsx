"use client";

import { useState } from "react";

interface LeadFormProps {
  suburb?: string;
  headline?: string;
  variant?: "inline" | "modal";
  onClose?: () => void;
}

export default function LeadForm({
  suburb = "",
  headline,
  variant = "inline",
  onClose,
}: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    suburb: suburb,
    contactTime: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder — wire to Formspree, EmailJS, or custom webhook
    console.log("Lead form submission:", formData);
    setSubmitted(true);
  };

  const formContent = submitted ? (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Thank You!
      </h3>
      <p className="text-gray-600">
        We&apos;ve received your enquiry and will match you with a local dentist
        shortly. A dental provider will be in touch soon.
      </p>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-name" className="block text-sm font-medium text-gray-700 mb-1">
            Name *
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <input
            id="lead-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            placeholder="04XX XXX XXX"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-suburb" className="block text-sm font-medium text-gray-700 mb-1">
            Suburb
          </label>
          <input
            id="lead-suburb"
            type="text"
            value={formData.suburb}
            onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            placeholder="Your suburb"
          />
        </div>
        <div>
          <label htmlFor="lead-time" className="block text-sm font-medium text-gray-700 mb-1">
            Preferred Contact Time
          </label>
          <select
            id="lead-time"
            value={formData.contactTime}
            onChange={(e) => setFormData({ ...formData, contactTime: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
          >
            <option value="">Any time</option>
            <option value="morning">Morning (8am – 12pm)</option>
            <option value="afternoon">Afternoon (12pm – 5pm)</option>
            <option value="evening">Evening (5pm – 8pm)</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="lead-message" className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          id="lead-message"
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
          placeholder="Tell us what you're looking for (e.g., general check-up, emergency, cosmetic work)"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary-500 text-white font-semibold py-3 rounded-lg hover:bg-primary-600 transition-colors text-sm"
      >
        Request a Callback
      </button>
      <p className="text-xs text-gray-500 text-center">
        We&apos;ll match you with a local dental provider. No obligation, no cost
        to you.
      </p>
    </form>
  );

  if (variant === "modal") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
        <div
          className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            aria-label="Close form"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {headline || "Request a Callback"}
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Fill in your details and we&apos;ll connect you with a local dentist.
          </p>
          {formContent}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
      {headline && (
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{headline}</h2>
      )}
      <p className="text-gray-600 mb-6 text-sm">
        Fill in your details below and we&apos;ll match you with a local dental
        provider. No obligation, no cost to you.
      </p>
      {formContent}
    </div>
  );
}
