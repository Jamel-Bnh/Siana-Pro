import Link from "next/link";
import { CirclePlus } from "lucide-react";

export default function NewServiceCard() {
  return (
    <div className="flex min-h-85 flex-col items-center justify-center rounded-4xl border border-dashed border-[#c9d8f4] bg-[#f6f9ff] px-6 py-8 text-center shadow-[0_4px_16px_rgba(28,95,212,0.06)]">
      <CirclePlus className="h-10 w-10 text-[#8aa3cf]" />
      <h3 className="mt-4 text-[24px] font-bold leading-tight text-[#1f3d7a] md:text-[28px]">Nouveau service</h3>
      <p className="mt-3 max-w-72 text-[15px] leading-relaxed text-[#5f739b] md:text-[17px]">
        Vous avez besoin d&apos;aide ?
        <br />
        Trouvez un artisan qualifié en quelques clics.
      </p>
      <Link
        href="/artisans"
        className="mt-6 inline-flex h-11 items-center rounded-full bg-[#1c5fd4] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#184fb2]"
      >
        Commencer
      </Link>
    </div>
  );
}
