import Image from "next/image";
import Link from "next/link";

export default function ServicesFooter() {
  return (
    <footer className="border-t border-[#DCE3EE] bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-8 py-8 text-sm text-[#667085] lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex h-8 w-[153.88px] items-center gap-2.5">
          <Image src="/Icon.png" alt="Siana Pro icon" width={32} height={32} className="h-8 w-8" />
          <span className="text-[20px] font-extrabold leading-none tracking-[-0.02em] text-[#0F172A]">
            Siana Pro
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/conditions" className="hover:text-[#1D4ED8]">
            Conditions d&apos;utilisation
          </Link>
          <Link href="/privacy" className="hover:text-[#1D4ED8]">
            Politique de confidentialite
          </Link>
          <Link href="/contact" className="hover:text-[#1D4ED8]">
            Contact
          </Link>
        </div>

        <p className="text-[#98A2B3]">(c) 2023 Siana Pro Tunisie. Tous droits reserves.</p>
      </div>
    </footer>
  );
}
