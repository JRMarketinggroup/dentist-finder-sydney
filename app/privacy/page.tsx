import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Dentists Sydney",
  description:
    "Read the privacy policy for dentistssydney.com.au. Learn how we collect, use and protect your personal information.",
  alternates: {
    canonical: "https://dentistssydney.com.au/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-500 to-navy-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8 text-gray-700 text-sm leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how dentistssydney.com.au
              (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) collects, uses, discloses and protects
              your personal information. We are committed to protecting your
              privacy and complying with the Australian Privacy Principles (APPs)
              under the Privacy Act 1988 (Cth).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              2. Information We Collect
            </h2>
            <p className="mb-2">
              We may collect the following personal information when you use our
              website or submit an enquiry:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your name</li>
              <li>Phone number</li>
              <li>Suburb or location</li>
              <li>Preferred contact time</li>
              <li>Details about the dental services you are seeking</li>
              <li>
                Any other information you voluntarily provide in the message
                field
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              3. How We Use Your Information
            </h2>
            <p className="mb-2">We use your personal information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Match you with a local dental provider in your area
              </li>
              <li>
                Forward your enquiry details to relevant dental professionals
              </li>
              <li>Respond to your questions and enquiries</li>
              <li>Improve our services and website experience</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              4. Sharing Your Information
            </h2>
            <p>
              We share your enquiry information with dental providers who may be
              able to assist you. These providers are independent practitioners
              and are responsible for their own privacy practices. We do not sell
              your personal information to unrelated third parties for marketing
              purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              5. Data Security
            </h2>
            <p>
              We take reasonable steps to protect your personal information from
              misuse, interference, loss, unauthorised access, modification or
              disclosure. However, no method of electronic transmission or
              storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              6. Cookies and Analytics
            </h2>
            <p>
              Our website may use cookies and analytics tools to understand how
              visitors use our site. This data is used to improve our services
              and is not used to personally identify you. You can disable cookies
              in your browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              7. Your Rights
            </h2>
            <p>
              You have the right to access, correct or request deletion of your
              personal information. To make a request, please contact us using
              the details below.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              8. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to make
              a complaint, please contact us at info@dentistssydney.com.au.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will
              be posted on this page with an updated effective date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
