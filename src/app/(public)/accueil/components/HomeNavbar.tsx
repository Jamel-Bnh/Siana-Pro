import Link from "next/link";

export default function HomeNavbar() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-8 h-8" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Handle */}
            <path d="M22 18V12C22 9.79 23.79 8 26 8H38C40.21 8 42 9.79 42 12V18" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Upper body */}
            <rect x="6" y="18" width="52" height="20" rx="4" fill="#2563EB" />
            {/* White band */}
            <rect x="6" y="34" width="52" height="4" fill="white" />
            {/* Left buckle notch */}
            <rect x="18" y="30" width="8" height="8" rx="1" fill="white" />
            {/* Right buckle notch */}
            <rect x="38" y="30" width="8" height="8" rx="1" fill="white" />
            {/* Lower body */}
            <rect x="6" y="38" width="52" height="12" rx="4" fill="#2563EB" />
            {/* Thin line separating lower body top */}
            <rect x="6" y="38" width="52" height="1.5" fill="#1D4ED8" />
          </svg>
          <span className="text-lg font-bold text-gray-900 tracking-tight">Siana Pro</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">
              Accueil
            </Link>
            <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Services
            </Link>
            <Link href="/artisans" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Artisans
            </Link>
            <Link href="/devenir-pro" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Devenir Pro
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="border border-gray-300 text-gray-700 text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
            >
              S&apos;inscrire
            </Link>
          </div>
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
