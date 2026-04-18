import Link from "next/link";

type QuoteFlashBannerProps = {
  joinedCount: number;
};

export default function QuoteFlashBanner({ joinedCount }: QuoteFlashBannerProps) {
  return (
    <section className="mt-6 overflow-hidden rounded-[18px] bg-gradient-to-r from-[#1d4ed8] to-[#2547c4] px-8 py-7 text-white">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6e3ff]">Offre Flash Siana</p>
      <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-4xl font-extrabold tracking-tight">Boostez votre visibilite cette semaine !</h3>
          <p className="mt-2 max-w-2xl text-base text-[#dbe7ff]">
            Repondez a 3 devis en moins de 1h pour gagner le badge Reactivite Pro et apparaitre en tete des recherches clients.
          </p>
        </div>

        <Link
          href="/espace-artisan/statistique"
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-white px-8 text-sm font-bold text-[#1b49cc] shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.02]"
        >
          Voir mes statistiques
        </Link>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex -space-x-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-[#f5f9ff] text-[10px] font-bold text-[#1d4ed8]">A</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-[#dbeafe] text-[10px] font-bold text-[#1d4ed8]">M</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-[#93c5fd] text-[10px] font-bold text-[#12389f]">+{joinedCount}</span>
        </div>
        <p className="text-xs font-medium text-[#cfdbff]">Deja {joinedCount} artisans ont rejoint le badge cette semaine</p>
      </div>
    </section>
  );
}
