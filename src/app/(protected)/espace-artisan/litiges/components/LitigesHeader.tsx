type LitigesHeaderProps = {
  total: number;
};

export default function LitigesHeader({ total }: LitigesHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-[#101828]">Litiges</h1>
        <p className="mt-2 text-sm text-[#667085]">Suivez les cas annules ou devis refuses.</p>
      </div>

      <span className="rounded-full bg-[#fee2e2] px-3 py-1 text-xs font-semibold text-[#b42318]">
        {total} dossier(s)
      </span>
    </div>
  );
}
