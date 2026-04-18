import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#101828]">Contact</h1>
      <p className="mt-4 text-[#475467]">
        Besoin d&apos;aide ? Notre equipe support est disponible pour vous repondre.
      </p>

      <div className="mt-8 rounded-2xl border border-[#d9e3f4] bg-white p-6 shadow-sm">
        <p className="text-sm text-[#344054]">
          Email support: <a className="font-semibold text-[#1f4fbf]" href="mailto:support@sianapro.tn">support@sianapro.tn</a>
        </p>
        <p className="mt-2 text-sm text-[#344054]">Telephone: +216 70 000 000</p>
        <p className="mt-2 text-sm text-[#344054]">Adresse: Tunis, Tunisie</p>
      </div>

      <div className="mt-8">
        <Link href="/a-propos" className="text-sm font-semibold text-[#1f4fbf] hover:underline">
          Retour vers A propos
        </Link>
      </div>
    </main>
  );
}
