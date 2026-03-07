import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0F49BD]">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="relative bg-[#275BC3] rounded-3xl px-8 py-16 lg:px-20 lg:py-20 text-center border border-white/10 shadow-2xl shadow-blue-950/50">
          {/* Subtle glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5">
              Vous êtes un professionnel qualifié ?
            </h2>
            <p className="text-blue-200/70 max-w-xl mx-auto mb-10 text-sm leading-relaxed">
              Rejoignez le réseau Siana Pro et développez votre clientèle. Nous vous apportons
              des chantiers qualifiés sans effort commercial.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/devenir-pro"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-orange-500/25"
              >
                Devenir Partenaire
              </Link>
              <Link
                href="/devenir-pro"
                className="border border-white/20 text-white hover:bg-white/5 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
