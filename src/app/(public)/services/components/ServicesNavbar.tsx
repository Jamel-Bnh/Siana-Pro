import Image from "next/image";
import Link from "next/link";

export default function ServicesNavbar() {
  return (
    <header className="w-full border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex h-18.25 w-full max-w-7xl items-center justify-between px-10">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link href="/" className="flex h-8 w-[153.88px] items-center gap-2.5">
            <Image src="/Icon.png" alt="Siana Pro icon" width={32} height={32} className="h-8 w-8" />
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
            <Link href="/services" className="text-sm font-semibold text-[#1D4ED8]">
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
