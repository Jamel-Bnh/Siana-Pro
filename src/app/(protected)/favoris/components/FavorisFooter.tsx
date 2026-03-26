import Link from "next/link";
import type { PublicCategory } from "@/types/public-services";

interface FavorisFooterProps {
  categories: PublicCategory[];
}

export default function FavorisFooter({ categories }: FavorisFooterProps) {
  const categoryLinks = categories.slice(0, 4);

  return (
    <footer className="bg-[#fffdf9] text-[#a16f4e]">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-3 text-[18px]">
          <Link href="/a-propos" className="transition-colors hover:text-[#ff6b00]">A propos</Link>
          <Link href="/conditions" className="transition-colors hover:text-[#ff6b00]">Conditions generales</Link>
          <Link href="/confidentialite" className="transition-colors hover:text-[#ff6b00]">Confidentialite</Link>
          <Link href="/aide" className="transition-colors hover:text-[#ff6b00]">Aide</Link>
        </div>

        <div className="mb-8 flex items-center justify-center gap-6 text-[#a16f4e]">
          {["facebook", "instagram", "linkedin"].map((network) => (
            <span key={network} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c2ae] text-sm uppercase">
              {network.slice(0, 2)}
            </span>
          ))}
        </div>

        <p className="text-center text-[15px]">© 2026 Siana Pro. Tous droits reserves.</p>
      </div>
    </footer>
  );
}
