import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="bg-gray-100 py-6 px-4 lg:px-10">
      <div className="max-w-7xl mx-auto">
      {/* Card with rounded corners + bg image inside */}
      <div className="relative overflow-hidden rounded-3xl">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero_propos.png')" }}
      />
      {/* Dark blue overlay */}
      <div className="absolute inset-0 bg-[#1a2f6b]/80" />

      <div className="relative px-6 lg:px-10 pt-16 pb-20 lg:pt-20 lg:pb-24 text-center">
        {/* Badge */}
        <span className="inline-block bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-7">
          Siana Pro Tunisie
        </span>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
          Votre partenaire de confiance pour l&apos;entretien de la maison
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-10">
          Nous connectons les foyers tunisiens avec les meilleurs artisans certifiés.
          Qualité, sécurité et transparence garanties.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/services"
            className="bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm"
          >
            Nos Services
          </Link>
          <Link
            href="/devenir-pro"
            className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm"
          >
            Rejoindre l&apos;équipe
          </Link>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}
