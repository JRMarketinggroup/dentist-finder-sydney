import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Dentists Sydney",
  description:
    "Read the terms of service for dentistssydney.com.au. Understand the conditions of using our dental referral and matching service.",
  alternates: {
    canonical: "https://dentistssydney.com.au/terms/",
  },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-500 to-navy-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Terms of Service</h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8 text-gray-700 text-sm leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              1. About This Service
            </h2>
            <p>
              dentistssydney.com.au is a dental referral and lead generation
              service. We connect patients with local dental providers across
              Greater Sydney. We are not a dental clinic, do not employ dentists,
              and do not provide dental treatment directly. All dental services
              are delivered by independent, licensed dental professionals.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              2. No Medical Advice
            </h2>
            <p>
              The information on this website is for general informational
              purposes only and does not constitute medical or dental advice. You
              should always consult a qualified dental professional for advice
              specific to your situation. We do not guarantee the accuracy or
              completeness of any information on this site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              3. Referral Service
            </h2>
            <p>
              When you submit an enquiry through our website, your information
              may be shared with one or more dental providers in your area. We do
              not guarantee that a provider will contact you or that you will be
              satisfied with the services provided. The relationship between you
              and any dental provider is independent of dentistssydney.com.au.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              4. No Guarantees
            </h2>
            <p>
              We do not guarantee the quality, safety, or suitability of any
              dental provider or treatment. We do not endorse or recommend any
              specific dental practitioner. It is your responsibility to verify
              the qualifications and suitability of any dental provider before
              receiving treatment.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              5. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, dentistssydney.com.au, its
              owners, operators and affiliates shall not be liable for any
              direct, indirect, incidental, consequential or special damages
              arising from your use of this website or any referral made through
              it. This includes but is not limited to damages for loss of
              profits, data, or other intangible losses.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              6. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, graphics, logos and
              design, is the property of dentistssydney.com.au and is protected
              by Australian and international copyright laws. You may not
              reproduce, distribute or create derivative works without our prior
              written consent.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              7. Third-Party Links
            </h2>
            <p>
              Our website may contain links to third-party websites. We are not
              responsible for the content, privacy practices or terms of any
              external sites. Visiting third-party sites is at your own risk.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              8. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms of Service at any time.
              Changes will be effective when posted on this page. Your continued
              use of the website constitutes acceptance of the updated terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              9. Governing Law
            </h2>
            <p>
              These Terms of Service are governed by the laws of New South Wales,
              Australia. Any disputes will be subject to the exclusive
              jurisdiction of the courts of New South Wales.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              10. Contact
            </h2>
            <p>
              If you have any questions about these Terms of Service, please
              contact us at info@dentistssydney.com.au.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
