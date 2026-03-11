import Link from "next/link";
import { isAuthenticated } from "@/lib/auth";
import { logoutAndRedirect } from "@/app/(auth)/actions";

export default async function AProposNavbar() {
  const authed = await isAuthenticated();

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto w-full flex items-center justify-between py-4 px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-8 h-8" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="navLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4F8EF7" />
                <stop offset="100%" stopColor="#1229CC" />
              </linearGradient>
              <clipPath id="navLogoDiamond">
                <rect x="14" y="14" width="72" height="72" rx="18" ry="18" transform="rotate(45 50 50)" />
              </clipPath>
            </defs>
            {/* Diamond body */}
            <rect x="14" y="14" width="72" height="72" rx="18" ry="18"
              fill="url(#navLogoGrad)" transform="rotate(45 50 50)" />
            {/* Bottom-right shading */}
            <rect x="14" y="14" width="72" height="72" rx="18" ry="18"
              fill="#1229CC" opacity="0.35" transform="rotate(45 50 50)"
              clipPath="url(#navLogoDiamond)" />
            {/* Glossy white reflection */}
            <ellipse cx="36" cy="32" rx="18" ry="11"
              fill="white" opacity="0.55" transform="rotate(-38 36 32)"
              clipPath="url(#navLogoDiamond)" />
          </svg>
          <span className="text-lg font-bold text-gray-900 tracking-tight">Siana Pro</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Accueil
            </Link>
            <Link href="/service-page" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Services
            </Link>
            <Link href="/a-propos" className="text-sm font-semibold text-gray-900 border-b-2 border-blue-600 pb-0.5">
              À propos
            </Link>
            <Link href="/devenir-pro" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Devenir Pro
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Contact
            </Link>
          </nav>

          {authed ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="border border-gray-300 text-gray-700 text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Mon espace
              </Link>
              <form action={logoutAndRedirect}>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
                >
                  Déconnexion
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
            >
              Se connecter
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-gray-700 hover:text-gray-900" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
