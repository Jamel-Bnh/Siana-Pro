import Link from "next/link";
import { CirclePlus } from "lucide-react";

export default function NewServiceCard() {
  return (
    <div className="flex min-h-115 flex-col items-center justify-center rounded-2xl border border-dashed border-[#cfd3da] bg-[#f8f9fb] px-8 text-center">
      <CirclePlus className="h-12 w-12 text-[#9fb0c8]" />
      <h3 className="mt-5 text-[40px] font-semibold text-[#101828] md:text-[42px]">Nouveau service</h3>
      <p className="mt-3 max-w-95 text-xl leading-relaxed text-[#6b7280] md:text-2xl">
        Vous avez besoin d&apos;aide ?
        <br />
        Trouvez un artisan qualifié en quelques clics.
      </p>
      <Link
        href="/artisans"
        className="mt-8 inline-flex h-12 items-center rounded-xl bg-[#ff6b00] px-7 text-lg font-semibold text-white hover:bg-[#e86000]"
      >
        Commencer
      </Link>
    </div>
  );
}
