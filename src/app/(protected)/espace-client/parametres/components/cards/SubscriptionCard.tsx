type SubscriptionCardProps = {
  planName: string;
  statusLabel: string;
};

export default function SubscriptionCard({
  planName,
  statusLabel,
}: SubscriptionCardProps) {
  return (
    <article className="rounded-xl bg-[#21409a] p-4 text-white shadow-[0_8px_24px_rgba(33,64,154,0.25)]">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a8bffc]">
        Abonnement
      </p>
      <h3 className="mt-1.5 text-[34px] font-bold leading-tight">{planName}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-[#d9e4ff]">
        Profitez de toutes les fonctionnalites avancees de gestion de la
        clientele.
      </p>

      <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#eaf0ff]">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#f6b37d] text-[10px] text-[#ffb57c]">
          ✓
        </span>
        {statusLabel}
      </p>

      <button
        type="button"
        className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#ff6b00] text-[15px] font-semibold text-white transition-colors hover:bg-[#e55f00]"
      >
        Gerer mon offre
      </button>
    </article>
  );
}
