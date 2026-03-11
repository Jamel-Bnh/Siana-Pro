import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="py-16 bg-[#1a3dc4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Prêt à nous faire confiance ?
        </h2>
        <p className="text-blue-200 text-sm max-w-xl mx-auto mb-10">
          Trouvez le professionnel idéal pour votre projet en quelques clics, ou rejoignez notre
          réseau de pros certifiés.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/service-page"
            className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm"
          >
            Trouver un pro
          </Link>
          <Link
            href="/devenir-pro"
            className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm"
          >
            Devenir Prestataire
          </Link>
        </div>
      </div>
    </section>
  );
}
