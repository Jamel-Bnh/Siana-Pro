import { Clock3, History, ShieldCheck } from "lucide-react";

type AccountSecurityCardProps = {
  loading: boolean;
  profileLabel: string;
  locationLabel: string;
  latestConnectionLabel: string;
  twoFactorEnabled: boolean;
  onToggleTwoFactor: () => void;
  onOpenPasswordModal: () => void;
};

export default function AccountSecurityCard({
  loading,
  profileLabel,
  locationLabel,
  latestConnectionLabel,
  twoFactorEnabled,
  onToggleTwoFactor,
  onOpenPasswordModal,
}: AccountSecurityCardProps) {
  return (
    <article className="rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="mb-3 flex items-start gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef3ff] text-[#2f5ec6]">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-xl font-bold leading-tight text-[#101828]">
            Securite du compte
          </h2>
          <p className="text-[13px] text-[#5f739b]">
            Protegez l&apos;acces a votre espace Siana Pro.
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-[#f3f6fb] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-semibold leading-none text-[#1f2a44]">
              Mot de passe
            </p>
            <p className="mt-1 text-xs text-[#6e82ab]">
              {loading ? "Chargement..." : `Compte ${profileLabel} synchronise`}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPasswordModal}
            className="inline-flex h-9 items-center rounded-lg border border-[#cad8f0] bg-white px-4 text-[13px] font-semibold text-[#1f4fbf] transition-colors hover:bg-[#f7faff]"
          >
            Modifier
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-[#e6ebf5] px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base font-semibold leading-none text-[#1f2a44]">
              Authentification a deux facteurs (2FA)
            </p>
            <p className="mt-1 max-w-116 text-xs leading-relaxed text-[#6e82ab]">
              Ajoutez une couche de securite supplementaire a votre compte en
              exigeant un code de verification.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleTwoFactor}
            aria-label="Basculer 2FA"
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              twoFactorEnabled ? "bg-[#f97316]" : "bg-[#c8d1e2]"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
                twoFactorEnabled ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[#e7edf8] px-3 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9ab0d4]">
            Sessions actives
          </p>
          <div className="mt-2 flex items-start gap-2">
            <Clock3 className="mt-0.5 h-4 w-4 text-[#9ab0d4]" />
            <div>
              <p className="text-[13px] font-medium text-[#2c3f63]">
                {loading ? "Session web" : `${profileLabel} - ${locationLabel}`}
              </p>
              <p className="text-[11px] text-[#22a06b]">Session actuelle</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#e7edf8] px-3 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9ab0d4]">
            Historique
          </p>
          <div className="mt-2 flex items-start gap-2">
            <History className="mt-0.5 h-4 w-4 text-[#9ab0d4]" />
            <div>
              <p className="text-[13px] font-medium text-[#2c3f63]">
                Derniere connexion
              </p>
              <p className="text-[11px] text-[#7f93bc]">
                {latestConnectionLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
