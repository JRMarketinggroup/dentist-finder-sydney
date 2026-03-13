import { Metadata } from "next";
import Link from "next/link";
import {
  suburbs,
  getSuburbBySlug,
  getNearbySuburbs,
} from "@/lib/suburbs";
import {
  generateSuburbContent,
  generateMetaDescription,
  services,
} from "@/lib/content-generator";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import SuburbHero from "@/components/SuburbHero";
import ServiceCard from "@/components/ServiceCard";
import FAQAccordion from "@/components/FAQAccordion";
import LeadForm from "@/components/LeadForm";

interface PageProps {
  params: { suburb: string };
}

export function generateStaticParams() {
  return suburbs.map((s) => ({ suburb: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const suburb = getSuburbBySlug(params.suburb);
  if (!suburb) return { title: "Not Found" };

  const description = generateMetaDescription(suburb.name);

  return {
    title: `Dentist ${suburb.name} | Find a Local Dentist Near You`,
    description,
    openGraph: {
      title: `Dentist ${suburb.name} | Find a Local Dentist Near You`,
      description,
      url: `https://dentistssydney.com.au/dentist/${suburb.slug}/`,
      siteName: "Dentists Sydney",
      type: "website",
    },
    alternates: {
      canonical: `https://dentistssydney.com.au/dentist/${suburb.slug}/`,
    },
  };
}

export default function SuburbPage({ params }: PageProps) {
  const suburb = getSuburbBySlug(params.suburb);
  if (!suburb) return <div>Suburb not found</div>;

  const content = generateSuburbContent(suburb.name);
  const nearby = getNearbySuburbs(suburb, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: `Dentist ${suburb.name}`,
        description: `Find a trusted dentist in ${suburb.name}, Sydney NSW. General, cosmetic and emergency dental services.`,
        areaServed: {
          "@type": "Place",
          name: `${suburb.name}, Sydney NSW`,
        },
        serviceType: "Dentist",
        url: `https://dentistssydney.com.au/dentist/${suburb.slug}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SuburbHero suburb={suburb.name} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Home", href: "/" },
            { label: "Find a Dentist", href: "/#suburbs" },
            { label: suburb.name },
          ]}
        />
      </div>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <p className="text-gray-700 leading-relaxed text-base">
            {content.intro}
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Dental Services in {suburb.name}
          </h2>
          <p className="text-gray-600 mb-8">
            Local dental practices offer a comprehensive range of treatments.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Local */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Why Choose a Local Dentist in {suburb.name}
          </h2>
          <p className="text-gray-700 leading-relaxed">{content.whyLocal}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Frequently Asked Questions — {suburb.name} Dentist
          </h2>
          <FAQAccordion faqs={content.faqs} />
        </div>
      </section>

      {/* Lead Capture */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <LeadForm
          suburb={suburb.name}
          headline={`Connect With a Dentist in ${suburb.name} Today`}
        />
      </section>

      {/* Nearby Suburbs */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Find Dentists in Nearby Suburbs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {nearby.map((s) => (
              <Link
                key={s.slug}
                href={`/dentist/${s.slug}/`}
                className="bg-white rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:text-primary-500 hover:border-primary-300 transition-colors text-center"
              >
                Dentist {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
