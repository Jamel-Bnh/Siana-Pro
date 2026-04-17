import { ShieldCheck } from "lucide-react";

export default function VerificationSidebar() {
  return (
    <aside className="space-y-6">
      <article className="rounded-3xl border border-[#d8e3f3] bg-white p-5 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
        <h3 className="text-lg font-semibold text-[#0f172a]">Pourquoi le B3 ?</h3>
        <p className="mt-2 text-sm leading-6 text-[#667085]">
          Le document B3 renforce la confiance des clients et securise les interventions entre utilisateurs et artisans verifies.
        </p>
        <ul className="mt-4 space-y-3 text-sm text-[#334155]">
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-[#2563eb]" />
            Acces prioritaire aux demandes premium.
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-[#2563eb]" />
            Badge de confiance visible sur votre profil.
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-[#2563eb]" />
            Verification plus rapide lors des paiements.
          </li>
        </ul>
      </article>

      <article className="rounded-3xl border border-[#d8e3f3] bg-white p-5 shadow-[0_6px_24px_rgba(16,24,40,0.05)]">
        <h3 className="text-lg font-semibold text-[#0f172a]">Conseils securite</h3>
        <ul className="mt-4 space-y-4 text-sm text-[#475467]">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#eff6ff] text-xs font-bold text-[#1d4ed8]">
              1
            </span>
            Capturez le document sur fond clair et sans reflet.
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#eff6ff] text-xs font-bold text-[#1d4ed8]">
              2
            </span>
            Verifiez que nom, numero et date sont lisibles.
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#eff6ff] text-xs font-bold text-[#1d4ed8]">
              3
            </span>
            Utilisez uniquement vos documents officiels a jour.
          </li>
        </ul>
      </article>
    </aside>
  );
}
