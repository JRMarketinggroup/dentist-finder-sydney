"use client";

import Link from "next/link";
import { useState } from "react";
import { suburbsByRegion } from "@/lib/suburbs";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const regions = Object.keys(suburbsByRegion).sort();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-primary-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
              />
            </svg>
            <span className="text-xl font-bold text-navy-600">
              Dentists Sydney
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-primary-500 transition-colors"
            >
              Home
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className="text-sm font-medium text-gray-700 hover:text-primary-500 transition-colors flex items-center gap-1"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                Find a Dentist
                <svg
                  className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-100 py-4 px-6 w-[600px] grid grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto">
                  {regions.map((region) => (
                    <div key={region}>
                      <h3 className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-2">
                        {region}
                      </h3>
                      <ul className="space-y-1">
                        {suburbsByRegion[region].slice(0, 5).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/dentist/${s.slug}/`}
                              className="text-sm text-gray-600 hover:text-primary-500 transition-colors"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                        {suburbsByRegion[region].length > 5 && (
                          <li className="text-xs text-gray-400">
                            +{suburbsByRegion[region].length - 5} more
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/about/"
              className="text-sm font-medium text-gray-700 hover:text-primary-500 transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact/"
              className="text-sm font-medium text-gray-700 hover:text-primary-500 transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/contact/"
              className="bg-primary-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
            >
              Get Matched
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 py-4 px-4" aria-label="Mobile navigation">
          <div className="space-y-3">
            <Link href="/" className="block text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/about/" className="block text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/contact/" className="block text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-2">
                Popular Suburbs
              </p>
              <div className="grid grid-cols-2 gap-2">
                {["parramatta", "chatswood", "bondi", "liverpool", "penrith", "cronulla", "manly", "newtown"].map(
                  (slug) => (
                    <Link
                      key={slug}
                      href={`/dentist/${slug}/`}
                      className="text-sm text-gray-600 hover:text-primary-500"
                      onClick={() => setMobileOpen(false)}
                    >
                      {slug.charAt(0).toUpperCase() + slug.slice(1)}
                    </Link>
                  )
                )}
              </div>
            </div>
            <Link
              href="/contact/"
              className="block text-center bg-primary-500 text-white font-medium px-4 py-2 rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              Get Matched
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
