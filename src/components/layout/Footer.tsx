import Link from "next/link";

const serviceLinks = ["Plomberie", "Électricité", "Climatisation", "Peinture", "Jardinage"];
const entrepriseLinks = [
  { label: "A propos", href: "/a-propos" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Blog", href: "/blog" },
  { label: "Presse", href: "/presse" },
  { label: "Contact", href: "/contact" },
];
const supportLinks = [
  { label: "Centre d'aide", href: "/aide" },
  { label: "Conditions d'utilisation", href: "/conditions" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Sécurité", href: "/securite" },
];

function SianaLogo({ className }: { className?: string }) {
  return (
    <svg className={className || "w-8 h-8"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18V12C22 9.79 23.79 8 26 8H38C40.21 8 42 9.79 42 12V18" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="6" y="18" width="52" height="20" rx="4" fill="#2563EB" />
      <rect x="6" y="34" width="52" height="4" fill="white" />
      <rect x="18" y="30" width="8" height="8" rx="1" fill="white" />
      <rect x="38" y="30" width="8" height="8" rx="1" fill="white" />
      <rect x="6" y="38" width="52" height="12" rx="4" fill="#2563EB" />
      <rect x="6" y="38" width="52" height="1.5" fill="#1D4ED8" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white text-gray-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-3">
              <SianaLogo className="w-7 h-7" />
              <h3 className="text-gray-900 font-bold text-lg">Siana Pro</h3>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              La première plateforme de confiance pour les services à domicile en Tunisie.
              Qualité, sécurité et rapidité.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" aria-label="Phone">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" aria-label="Email">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link href={`/services/${s.toLowerCase()}`} className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Entreprise</h4>
            <ul className="space-y-2.5">
              {entrepriseLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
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
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 text-xs">
            © 2025 Siana Pro. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 text-xs hover:text-gray-600 transition-colors">
              Français
            </button>
            <button className="text-gray-400 text-xs hover:text-gray-600 transition-colors">
              العربية
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
