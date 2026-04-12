import { BadgeCheck, ShieldCheck } from "lucide-react";

import type { PublicArtisan } from "@/types/public-services";

type ArtisanAboutSectionProps = {
  artisan: PublicArtisan;
};

function buildInsuranceCopy(artisan: PublicArtisan) {
  if (!artisan.insurance_verified) {
    return "Document d'assurance non valide pour le moment.";
  }

  if (artisan.insurance_provider?.trim()) {
    return `Assurance validee chez ${artisan.insurance_provider.trim()}.`;
  }

  return "Couverture professionnelle validee.";
}

export default function ArtisanAboutSection({ artisan }: ArtisanAboutSectionProps) {
  return (
    <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
      <h2 className="text-[28px] font-extrabold text-[#111a2d]">A propos</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[#415575]">
        {artisan.description?.trim() || "Description non renseignee pour le moment."}
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl bg-[#f8faff] p-3">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#1f3156]">
            <ShieldCheck className="h-4 w-4 text-[#1f4fbf]" />
            Identite {artisan.identity_verified ? "verifiee" : "en attente"}
          </p>
          <p className="mt-1 text-xs text-[#5d7196]">
            {artisan.identity_verified
              ? "Pieces d'identite validees par l'administration."
              : "Verification documentaire en cours."}
          </p>
        </div>

        <div className="rounded-xl bg-[#f8faff] p-3">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#1f3156]">
            <BadgeCheck className="h-4 w-4 text-[#1f4fbf]" />
            Assurance Pro {artisan.insurance_verified ? "validee" : "non validee"}
          </p>
          <p className="mt-1 text-xs text-[#5d7196]">{buildInsuranceCopy(artisan)}</p>
        </div>
      </div>
    </section>
  );
}
