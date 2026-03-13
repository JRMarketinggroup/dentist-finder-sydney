"use client";

import { useState } from "react";
import LeadForm from "./LeadForm";

interface SuburbHeroProps {
  suburb: string;
}

export default function SuburbHero({ suburb }: SuburbHeroProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-navy-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Find a Trusted Dentist in {suburb}
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 mb-8 leading-relaxed">
              Discover quality dental care in the {suburb} area. Family-friendly
              practices, bulk billing options available, and appointments to suit
              your schedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowModal(true)}
                className="bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Request a Callback
              </button>
              <a
                href="#services"
                className="border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm text-center"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <LeadForm
          suburb={suburb}
          headline={`Request a Callback — ${suburb}`}
          variant="modal"
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
