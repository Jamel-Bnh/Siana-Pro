import Link from "next/link";

const entrepriseLinks = [
  { label: "À propos", href: "/a-propos" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Presse", href: "/presse" },
  { label: "Blog", href: "/blog" },
];

const serviceLinks = [
  { label: "Plomberie", href: "/service-page" },
  { label: "Électricité", href: "/service-page" },
  { label: "Peinture", href: "/service-page" },
  { label: "Climatisation", href: "/service-page" },
];

const legalLinks = [
  { label: "Conditions Générales", href: "/conditions" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Cookies", href: "/cookies" },
  { label: "Contact", href: "/contact" },
];

export default function AboutFooter() {
  return (
    <footer className="bg-white text-gray-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <svg className="w-7 h-7" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 18V12C22 9.79 23.79 8 26 8H38C40.21 8 42 9.79 42 12V18" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" fill="none" />
                <rect x="6" y="18" width="52" height="20" rx="4" fill="#2563EB" />
                <rect x="6" y="34" width="52" height="4" fill="white" />
                <rect x="18" y="30" width="8" height="8" rx="1" fill="white" />
                <rect x="38" y="30" width="8" height="8" rx="1" fill="white" />
                <rect x="6" y="38" width="52" height="12" rx="4" fill="#2563EB" />
                <rect x="6" y="38" width="52" height="1.5" fill="#1D4ED8" />
              </svg>
              <span className="text-gray-900 font-bold text-lg tracking-tight">Siana Pro</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              La référence des services à domicile en Tunisie. Qualité, confiance et proximité.
            </p>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Entreprise</h4>
            <ul className="space-y-3">
              {entrepriseLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-700 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-700 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Légal</h4>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-700 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 text-center">
          <p className="text-gray-400 text-xs">
            © 2023 Siana Pro Tunisie. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
