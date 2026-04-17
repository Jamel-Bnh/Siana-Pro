type CalendrierHeaderProps = {
  totalEvents: number;
};

export default function CalendrierHeader({ totalEvents }: CalendrierHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-[#101828]">Mon calendrier</h1>
        <p className="mt-2 text-sm text-[#667085]">Suivez vos interventions confirmees et a venir.</p>
      </div>

      <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
        <p className="text-[#667085]">Interventions planifiees</p>
        <p className="text-2xl font-bold text-[#1d4ed8]">{totalEvents}</p>
      </div>
    </div>
  );
}
