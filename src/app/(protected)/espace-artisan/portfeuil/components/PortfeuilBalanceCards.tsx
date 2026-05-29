import { Wallet, ArrowRight, Banknote } from "lucide-react";

type PortfeuilBalanceCardsProps = {
  available: number;
  waiting: number;
  loading: boolean;
};

function formatAmount(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export default function PortfeuilBalanceCards({ available, waiting, loading }: PortfeuilBalanceCardsProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
      <article className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#2251df_0%,#1a49d0_45%,#1743bc_100%)] p-6 text-white shadow-[0_16px_40px_rgba(33,78,207,0.28)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/75">Solde disponible</p>
            <p className="mt-2 text-[42px] font-semibold leading-none tracking-[-0.04em] sm:text-[54px]">
              {loading ? "..." : formatAmount(available)}
              <span className="ml-2 text-2xl font-semibold align-middle sm:text-[24px]">TND</span>
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12 text-white/95 shadow-inner shadow-white/10">
            <Wallet size={20} />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">En attente</p>
            <p className="mt-1 text-lg font-semibold">{loading ? "..." : `${formatAmount(waiting)} TND`}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">Ce mois-ci</p>
            <p className="mt-1 text-lg font-semibold">{loading ? "..." : "+1,120.000 TND"}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">Dernier retrait</p>
            <p className="mt-1 text-lg font-semibold">15 Oct 2023</p>
          </div>
        </div>

        <div className="absolute -right-8 -bottom-10 h-40 w-40 rounded-full border-[18px] border-white/10" />
      </article>

      <article className="flex flex-col rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#edf4ff] text-[#2251df]">
                <Banknote size={20} />
              </div>
              <div>
                <h2 className="text-[18px] font-semibold text-slate-950">Retrait Flouci</h2>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Transférez vos gains instantanément vers votre portefeuille Flouci. Pas de frais de plateforme pour les artisans certifiés.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
            <span className="text-slate-500">Numéro lié</span>
            <span className="font-semibold text-slate-800">+216 22 ••• • 456</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
            <span className="text-slate-500">Délai</span>
            <span className="font-semibold text-[#2251df]">Instantané</span>
          </div>
        </div>

        <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2251df] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_26px_rgba(34,81,223,0.28)] transition-colors hover:bg-[#1846cb]">
          Demander un retrait
          <ArrowRight size={16} />
        </button>
      </article>
    </div>
  );
}
