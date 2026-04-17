type ProfilHeaderProps = {
  status: string;
};

export default function ProfilHeader({ status }: ProfilHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-[#101828]">Profil artisan</h1>
        <p className="mt-2 text-sm text-[#667085]">Verifiez vos informations publiques et vos competences.</p>
      </div>

      <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
        Statut: {status}
      </span>
    </div>
  );
}
