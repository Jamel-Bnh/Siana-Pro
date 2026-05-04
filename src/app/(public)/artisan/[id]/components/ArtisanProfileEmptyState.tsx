import Link from "next/link";

type ArtisanProfileEmptyStateProps = {
  error?: string | null;
};

export default function ArtisanProfileEmptyState({ error }: ArtisanProfileEmptyStateProps) {
  return (
    <section className="rounded-2xl border border-[#e1e6ef] bg-white p-8 text-center">
      <h1 className="text-2xl font-bold text-[#152341]">Profil introuvable</h1>
      <p className="mt-2 text-sm text-[#5f7296]">{error || "Impossible de charger cet artisan."}</p>
      <Link
        href="/artisans"
        className="mt-5 inline-flex rounded-lg bg-[#1f4fbf] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a46aa]"
      >
        Retour a la liste
      </Link>
    </section>
  );
}
