import Link from "next/link";

const entrepriseLinks = [
  { label: "À propos", href: "/a-propos" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Presse", href: "/presse" },
  { label: "Blog", href: "/blog" },
];

const serviceLinks = [
  { label: "Plomberie", href: "/services/plomberie" },
  { label: "Électricité", href: "/services/electricite" },
  { label: "Peinture", href: "/services/peinture" },
  { label: "Climatisation", href: "/services/climatisation" },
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
              <svg className="w-7 h-7" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F8EF7" />
                    <stop offset="100%" stopColor="#1229CC" />
                  </linearGradient>
                  <clipPath id="footerLogoDiamond">
                    <rect x="14" y="14" width="72" height="72" rx="18" ry="18" transform="rotate(45 50 50)" />
                  </clipPath>
                </defs>
                <rect x="14" y="14" width="72" height="72" rx="18" ry="18"
                  fill="url(#footerLogoGrad)" transform="rotate(45 50 50)" />
                <rect x="14" y="14" width="72" height="72" rx="18" ry="18"
                  fill="#1229CC" opacity="0.35" transform="rotate(45 50 50)"
                  clipPath="url(#footerLogoDiamond)" />
                <ellipse cx="36" cy="32" rx="18" ry="11"
                  fill="white" opacity="0.55" transform="rotate(-38 36 32)"
                  clipPath="url(#footerLogoDiamond)" />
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
