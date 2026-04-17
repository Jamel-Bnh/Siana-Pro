type VerificationStatusCardProps = {
  statusLabel: string;
};

export default function VerificationStatusCard({ statusLabel }: VerificationStatusCardProps) {
  return (
    <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
      <h2 className="text-xl font-semibold text-[#101828]">Etat du dossier</h2>
      <p className="mt-3 text-sm text-[#475467]">
        Statut actuel: <span className="font-semibold text-[#101828]">{statusLabel}</span>
      </p>
      <p className="mt-2 text-sm text-[#667085]">
        Cette page est connectee au dashboard partenaire pour afficher votre statut B3 en temps reel.
      </p>
    </article>
  );
}
