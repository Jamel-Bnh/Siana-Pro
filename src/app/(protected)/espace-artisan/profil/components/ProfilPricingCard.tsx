type ProfilPricingItem = {
  id: number;
  type: "hour" | "m2" | "quote";
  amount: number;
  description: string;
};

type ProfilPricingCardProps = {
  highlightedPrice: number;
  pricing: ProfilPricingItem[];
};

export default function ProfilPricingCard({ highlightedPrice, pricing }: ProfilPricingCardProps) {
  return (
    <article className="rounded-2xl bg-[#1d4ed8] p-5 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/80">Tarif principal</p>
      <p className="mt-2 text-4xl font-bold">{Math.round(highlightedPrice || 0)} <span className="text-xl">TND</span></p>
      <div className="mt-4 space-y-2 text-xs text-white/90">
        {pricing.map((item) => (
          <p key={item.id}>
            {item.type}: {Math.round(item.amount || 0)} TND {item.description ? `- ${item.description}` : ""}
          </p>
        ))}
        {pricing.length === 0 ? <p>Aucune tarification detaillee.</p> : null}
      </div>
    </article>
  );
}
