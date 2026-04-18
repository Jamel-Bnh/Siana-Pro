import Image from "next/image";
import Link from "next/link";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

export default function ServicesFooter() {
  return (
    <footer className="border-t border-[#DCE3EE] bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-8 py-8 text-sm text-[#667085] lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src={getStaticAssetUrl("/Container%20(1).png")}
            alt="Siana Pro"
            width={120}
            height={25}
            className="h-6 w-auto"
          />
        </Link>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/conditions" className="hover:text-[#1D4ED8]">
            Conditions d&apos;utilisation
          </Link>
          <Link href="/confidentialite" className="hover:text-[#1D4ED8]">
            Politique de confidentialite
          </Link>
          <Link href="/contact" className="hover:text-[#1D4ED8]">
            Contact
          </Link>
        </div>

        <p className="text-[#98A2B3]">© 2026 Siana Pro Tunisie. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
