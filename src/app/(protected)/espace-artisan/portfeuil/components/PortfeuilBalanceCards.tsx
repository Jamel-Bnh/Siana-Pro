type PortfeuilBalanceCardsProps = {
  available: number;
  waiting: number;
  loading: boolean;
};

export default function PortfeuilBalanceCards({ available, waiting, loading }: PortfeuilBalanceCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <article className="rounded-2xl bg-[#1d4ed8] p-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/80">Solde disponible</p>
        <p className="mt-2 text-4xl font-bold">{loading ? "..." : Math.round(available)} TND</p>
      </article>

      <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
        <p className="text-sm text-[#667085]">En attente</p>
        <p className="mt-2 text-3xl font-bold text-[#101828]">{loading ? "..." : Math.round(waiting)} TND</p>
      </article>
    </div>
  );
}
