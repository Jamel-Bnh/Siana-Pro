import Image from "next/image";
import Link from "next/link";

export default function ServicesNavbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-[73px] w-full max-w-[1280px] items-center justify-between px-10 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Icon.png" alt="Siana Pro icon" width={32} height={32} className="h-8 w-8" />
          <span className="text-lg font-bold text-gray-900 tracking-tight">Siana Pro</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/accueil" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Accueil
          </Link>
          <Link href="/services" className="text-sm font-semibold text-[#1D4ED8]">
            Nos Services
          </Link>
          <Link href="/devenir-pro" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Devenir Pro
          </Link>
          <Link href="/a-propos" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            A propos
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-[#1F2937] hover:bg-[#F3F4F6]"
          >
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C]"
          >
            Reserver
          </Link>
        </div>
      </div>
    </header>
  );
}
