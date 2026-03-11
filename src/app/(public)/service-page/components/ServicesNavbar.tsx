import Link from "next/link";

export default function ServicesNavbar() {
  return (
    <header className="w-full border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex h-18.25 w-full max-w-7xl items-center justify-between px-10">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link href="/" className="flex items-center gap-2">
            {/* Briefcase logo — same as accueil */}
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
            <span className="text-[20px] font-extrabold leading-none tracking-[-0.02em] text-[#0F172A]">
              Siana Pro
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <Link
              href="/accueil"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              Accueil
            </Link>
            <Link href="/service-page" className="text-sm font-semibold text-[#1D4ED8]">
              Nos Services
            </Link>
            <Link
              href="/devenir-pro"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              Devenir Pro
            </Link>
            <Link
              href="/a-propos"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              A propos
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors">
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="rounded-[10px] bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C]"
          >
            Reserver
          </Link>
        </div>
      </div>
    </header>
  );
}