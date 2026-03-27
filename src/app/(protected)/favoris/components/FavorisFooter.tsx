import Link from "next/link";
import type { PublicCategory } from "@/types/public-services";

interface FavorisFooterProps {
  categories: PublicCategory[];
}

export default function FavorisFooter({ }: FavorisFooterProps) {
  return (
    <footer className="bg-[#ffffff] text-[#a16f4e]">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">

        {/* Nav links */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[15px]">
          <Link href="/a-propos"        className="transition-colors hover:text-[#ff6b00]">À propos</Link>
          <Link href="/conditions"      className="transition-colors hover:text-[#ff6b00]">Conditions générales</Link>
          <Link href="/confidentialite" className="transition-colors hover:text-[#ff6b00]">Confidentialité</Link>
          <Link href="/aide"            className="transition-colors hover:text-[#ff6b00]">Aide</Link>
        </div>

        {/* Social icons */}
        <div className="mb-8 flex items-center justify-center gap-5">

          {/* Facebook */}
          <a href="#" aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c2ae] text-[#a16f4e] transition-colors hover:border-[#ff6b00] hover:text-[#ff6b00]">
            <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a href="#" aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c2ae] text-[#a16f4e] transition-colors hover:border-[#ff6b00] hover:text-[#ff6b00]">
            <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="#" aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c2ae] text-[#a16f4e] transition-colors hover:border-[#ff6b00] hover:text-[#ff6b00]">
            <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-center text-[14px]">© 2026 Siana Pro. Tous droits réservés.</p>
      </div>
    </footer>
  );
}