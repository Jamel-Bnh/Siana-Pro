import Link from "next/link";

export default function ReservationsFooter() {
  return (
    <footer className="mt-14 border-t border-[#e5e7eb] bg-[#f8f9fb]">
      <div className="mx-auto flex w-full max-w-360 flex-col items-center justify-between gap-4 px-7 py-6 text-[#6b7280] md:flex-row">
        <p className="text-sm">© 2023 Siana Pro. Tous droits réservés.</p>

        <div className="flex items-center gap-8 text-sm">
          <Link href="/aide" className="hover:text-[#ff6b00]">Aide</Link>
          <Link href="/confidentialite" className="hover:text-[#ff6b00]">Confidentialité</Link>
          <Link href="/conditions" className="hover:text-[#ff6b00]">Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
