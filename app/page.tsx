import { Metadata } from "next";
import Link from "next/link";
import { suburbsByRegion } from "@/lib/suburbs";
import { services } from "@/lib/content-generator";
import ServiceCard from "@/components/ServiceCard";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Dentists Sydney | Find a Local Dentist Near You",
  description:
    "Find a trusted dentist in Sydney. We connect you with quality local dental professionals for check-ups, emergency care, cosmetic treatments and more across all Sydney suburbs.",
  openGraph: {
    title: "Dentists Sydney | Find a Local Dentist Near You",
    description:
      "Find a trusted dentist in Sydney. We connect you with quality local dental professionals across all suburbs.",
    url: "https://dentistssydney.com.au/",
    siteName: "Dentists Sydney",
    type: "website",
  },
  alternates: {
    canonical: "https://dentistssydney.com.au/",
  },
};

export default function HomePage() {
  const regions = Object.entries(suburbsByRegion).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-navy-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find a Trusted Dentist in Sydney
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 mb-8 leading-relaxed">
              Looking for quality dental care? We connect you with experienced
              local dentists across Sydney — from general check-ups to emergency
              care, cosmetic treatments and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#suburbs"
                className="bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm text-center"
              >
                Find Your Suburb
              </a>
              <a
                href="#enquiry"
                className="border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm text-center"
              >
                Get Matched Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Dental Services Across Sydney
        </h2>
        <p className="text-gray-600 mb-8">
          Whatever your dental needs, we&apos;ll help you find the right provider.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      {/* Suburb Grid */}
      <section id="suburbs" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Find a Dentist by Suburb
          </h2>
          <p className="text-gray-600 mb-10">
            Browse dental services across Sydney&apos;s suburbs and regions.
          </p>
          <div className="space-y-10">
            {regions.map(([region, regionSuburbs]) => (
              <div key={region}>
                <h3 className="text-lg font-semibold text-primary-600 mb-4">
                  {region}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                  {regionSuburbs.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/dentist/${s.slug}/`}
                      className="bg-white rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:text-primary-500 hover:border-primary-300 transition-colors text-center"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Why Use Dentists Sydney?
          </h2>
          <p className="text-gray-600 mb-10">
            We make finding the right dentist simple, fast and free.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Local Matching",
              desc: "We connect you with dental professionals in your suburb so you can access care close to home.",
            },
            {
              title: "Free Service",
              desc: "Our matching service is completely free for patients. No hidden fees, no obligation.",
            },
            {
              title: "All Services Covered",
              desc: "From routine check-ups to emergency care and cosmetic dentistry — we cover all your dental needs.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="text-center bg-white rounded-xl border border-gray-100 shadow-sm p-8"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lead Form */}
      <section id="enquiry" className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm headline="Get Matched With a Sydney Dentist Today" />
        </div>
      </section>
    </>
  );
}
