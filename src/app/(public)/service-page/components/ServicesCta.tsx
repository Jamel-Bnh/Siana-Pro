import Link from "next/link";

export default function ServicesCta() {
  return (
    <section className="mt-8 rounded-3xl bg-[#1D4ED8] px-10 py-12 text-white">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Vous etes un professionnel ?</h2>
          <p className="mt-3 text-lg text-blue-100">
            Rejoignez le reseau Siana Pro et developpez votre activite en trouvant de nouveaux
            clients en Tunisie.
          </p>
        </div>

        <Link
          href="/devenir-partenaire"
          className="rounded-xl bg-[#F97316] px-8 py-4 text-base font-semibold text-white hover:bg-[#EA580C]"
        >
          Devenir Partenaire
        </Link>
      </div>
    </section>
  );
}
