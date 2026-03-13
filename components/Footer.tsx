import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              Dentists Sydney
            </h3>
            <p className="text-sm leading-relaxed">
              Connecting patients across Sydney with trusted local dental
              professionals. Find the right dentist for your needs today.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Popular Suburbs</h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Parramatta", slug: "parramatta" },
                { name: "Chatswood", slug: "chatswood" },
                { name: "Bondi", slug: "bondi" },
                { name: "Liverpool", slug: "liverpool" },
                { name: "Penrith", slug: "penrith" },
                { name: "Cronulla", slug: "cronulla" },
              ].map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/dentist/${s.slug}/`}
                    className="hover:text-white transition-colors"
                  >
                    Dentist {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-navy-700">
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong>Disclaimer:</strong> dentistssydney.com.au is a dental
            referral and lead generation service. We connect patients with local
            dental providers. We are not a dental clinic and do not provide
            dental treatment directly. All dental services are provided by
            independent, licensed dental professionals.
          </p>
          <p className="text-xs text-gray-500 mt-4">
            &copy; {new Date().getFullYear()} dentistssydney.com.au. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
