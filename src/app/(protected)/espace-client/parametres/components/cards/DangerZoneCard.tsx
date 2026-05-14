type DangerZoneCardProps = {
  deleting: boolean;
  onDelete: () => void | Promise<void>;
};

export default function DangerZoneCard({
  deleting,
  onDelete,
}: DangerZoneCardProps) {
  return (
    <article className="rounded-xl border border-dashed border-[#f7b4ad] bg-[#fff8f8] p-4">
      <p className="text-lg font-semibold leading-none text-[#e3483f]">
        Zone de danger
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-[#e66f68]">
        Une fois votre compte supprime, il n&apos;y a pas de retour en arriere.
        Soyez certain de votre choix.
      </p>
      <button
        type="button"
        disabled={deleting}
        onClick={() => {
          void onDelete();
        }}
        className="mt-3 text-sm font-semibold text-[#e3483f] transition-colors hover:text-[#c12f26] disabled:cursor-wait disabled:opacity-70"
      >
        {deleting
          ? "Suppression du compte..."
          : "Supprimer mon compte definitivement"}
      </button>
    </article>
  );
}
