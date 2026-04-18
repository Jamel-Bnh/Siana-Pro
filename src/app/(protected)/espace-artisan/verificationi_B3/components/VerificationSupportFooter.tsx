import Link from "next/link";

export default function VerificationSupportFooter() {
  return (
    <footer className="mt-6 rounded-3xl border border-[#cfe0f8] bg-linear-to-r from-[#eaf2ff] via-[#f4f8ff] to-[#eef8ff] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1d4ed8]">Besoin d&apos;aide ?</p>
          <h4 className="mt-1 text-lg font-semibold text-[#0f172a]">Notre equipe peut vous accompagner pour la verification B3.</h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/aide"
            className="inline-flex items-center justify-center rounded-xl border border-[#b8d0f2] bg-white px-4 py-2 text-sm font-semibold text-[#1e40af] transition hover:border-[#8fb1e2]"
          >
            Contacter le support
          </Link>
          <Link
            href="/espace-artisan/profile"
            className="inline-flex items-center justify-center rounded-xl bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1e40af]"
          >
            Mettre a jour mon profil
          </Link>
        </div>
      </div>
    </footer>
  );
}
