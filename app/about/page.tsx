import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Dentists Sydney",
  description:
    "Learn about Dentists Sydney — a free dental referral service connecting patients with trusted local dentists across Greater Sydney for all dental needs.",
  alternates: {
    canonical: "https://dentistssydney.com.au/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-500 to-navy-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            About Dentists Sydney
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl">
            We&apos;re on a mission to make finding quality dental care in Sydney
            simple, fast and stress-free.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Connecting Sydney with Quality Dental Care
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Dentists Sydney is a dental referral and matching service that helps
            patients across Greater Sydney find the right dental professional for
            their needs. Whether you&apos;re looking for a routine check-up, need
            emergency dental attention, or want to explore cosmetic dentistry
            options, we make the process of finding a local dentist simple and
            hassle-free.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <div className="space-y-4 mb-8">
            {[
              {
                step: "1",
                title: "Tell us what you need",
                desc: "Submit a quick enquiry with your suburb and the type of dental care you're looking for.",
              },
              {
                step: "2",
                title: "We match you locally",
                desc: "We connect your enquiry with a trusted dental provider in your local area.",
              },
              {
                step: "3",
                title: "Your dentist gets in touch",
                desc: "A local dental professional will contact you to arrange a convenient appointment.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Our Commitment
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We believe everyone deserves access to quality dental care close to
            home. Our service is completely free for patients — there are no
            hidden fees or obligations. We work with a network of experienced,
            licensed dental professionals across Sydney to ensure you receive
            excellent care.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Important Information
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Dentists Sydney is a referral and lead generation service. We are not
            a dental clinic and do not provide dental treatment directly. All
            dental services are delivered by independent, registered dental
            practitioners. We do not guarantee specific outcomes and recommend
            discussing your treatment options directly with the dental provider.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 mt-8">
            <h3 className="font-semibold text-primary-700 mb-2">
              Ready to find a dentist?
            </h3>
            <p className="text-sm text-primary-600 mb-4">
              Submit an enquiry and we&apos;ll connect you with a local dental
              professional.
            </p>
            <Link
              href="/contact/"
              className="inline-block bg-primary-500 text-white font-medium px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
