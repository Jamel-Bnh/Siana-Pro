import Image from "next/image";
import Link from "next/link";

export default function ArtisansFooter() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      {/* Same container as navbar: w-full px-6 lg:px-10 */}
      <div className="w-full px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3">

        {/* Left: Logo icon + stacked text — identical to navbar */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/artisan_logo.png"
            alt="Siana Pro"
            width={44}
            height={44}
            className="w-11 h-11 rounded-2xl"
            priority
          />
          <div className="flex flex-col leading-none gap-0.5">
            <span className="text-base font-extrabold text-[#111827] leading-none">Siana</span>
            <span className="text-base font-extrabold text-[#111827] leading-none">Pro</span>
          </div>
        </Link>

        {/* Center: Copyright */}
        <span className="text-gray-400 text-xs text-center flex-1 flex justify-center">
          © 2024 Siana Pro Tunisie. Tous droits réservés.
        </span>

        {/* Right: Links */}
        <div className="flex items-center gap-4 text-xs text-gray-500 shrink-0">
          <Link href="/conditions" className="hover:text-blue-600 transition-colors">Conditions</Link>
          <Link href="/confidentialite" className="hover:text-blue-600 transition-colors">Confidentialité</Link>
          <Link href="/aide" className="hover:text-blue-600 transition-colors">Aide</Link>
        </div>

      </div>
    </footer>
  );
}