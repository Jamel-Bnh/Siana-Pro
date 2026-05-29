import Link from "next/link";

type CalendrierHeaderProps = {
  totalEvents: number;
};

export default function CalendrierHeader({
  totalEvents,
}: CalendrierHeaderProps) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#121826]">
          Mon calendrier
        </h1>
        <p className="mt-1 text-sm font-medium text-[#6c7d99]">
          Gerez vos interventions et vos temps de repos.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-1 rounded-[12px] border border-[#dbe3f0] bg-white p-1 shadow-sm">
          <button
            type="button"
            className="h-8 rounded-[8px] bg-[#e9f0ff] px-4 text-xs font-bold uppercase tracking-wide text-[#2459ce]"
          >
            Mois
          </button>
          <button
            type="button"
            className="h-8 rounded-[8px] px-4 text-xs font-bold uppercase tracking-wide text-[#6d7f9c]"
          >
            Semaine
          </button>
          <button
            type="button"
            className="h-8 rounded-[8px] px-4 text-xs font-bold uppercase tracking-wide text-[#6d7f9c]"
          >
            Jour
          </button>
        </div>

        <Link
          href="/espace-artisan/devis"
          className="inline-flex h-10 items-center rounded-[12px] bg-[#2459ce] px-5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(36,89,206,0.28)]"
        >
          + Nouvelle Quote
        </Link>

        <div className="rounded-[12px] border border-[#dbe3f0] bg-white px-3 py-2 text-right shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#7d8ca5]">
            Planifiees
          </p>
          <p className="text-lg font-extrabold text-[#2459ce]">{totalEvents}</p>
        </div>
      </div>
    </div>
  );
}
