import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-3xl px-8 py-14 lg:px-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Vous êtes un professionnel qualifié ?
          </h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8 text-sm">
            Rejoignez le réseau Siana Pro et développez votre clientèle. Nous vous apportons
            des chantiers qualifiés sans effort commercial.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/devenir-pro"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
            >
              Devenir Partenaire
            </Link>
            <Link
              href="/devenir-pro"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
