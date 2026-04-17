type ProfilInfoCardProps = {
  profile: {
    category_id: number;
    description: string;
    experience_years?: number;
    insurance_provider?: string;
    tags: string[];
  } | null;
};

export default function ProfilInfoCard({ profile }: ProfilInfoCardProps) {
  return (
    <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
      <h2 className="text-xl font-semibold text-[#101828]">Informations</h2>
      <div className="mt-4 space-y-3 text-sm text-[#475467]">
        <p><span className="font-semibold text-[#101828]">Categorie:</span> {profile?.category_id || "-"}</p>
        <p><span className="font-semibold text-[#101828]">Description:</span> {profile?.description || "Aucune description"}</p>
        <p><span className="font-semibold text-[#101828]">Experience:</span> {profile?.experience_years || 0} an(s)</p>
        <p><span className="font-semibold text-[#101828]">Assurance:</span> {profile?.insurance_provider || "Non renseignee"}</p>
        <p><span className="font-semibold text-[#101828]">Zones:</span> {(profile?.tags || []).join(", ") || "Aucune"}</p>
      </div>
    </article>
  );
}
