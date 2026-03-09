const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="#0F49BD" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
      </svg>
    ),
    title: "Confiance Absolue",
    description: "Une communauté bâtie sur la transparence. Avis vérifiés et profils certifiés.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="#0F49BD" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
    title: "Qualité Garantie",
    description: "Suivi post-intervention et garantie satisfait ou refait sur nos services.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="#0F49BD" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z" />
      </svg>
    ),
    title: "Service Client 7j/7",
    description: "Une équipe locale basée à Tunis, disponible pour vous assister à tout moment.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="#0F49BD" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
      </svg>
    ),
    title: "Artisans Experts",
    description: "Sélection rigoureuse des meilleurs talents dans chaque domaine.",
  },
];

export default function MissionSection() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mission text */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Notre Mission
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-5">
              Siana Pro est née d&apos;un constat simple : trouver un artisan fiable en Tunisie est souvent
              un parcours du combattant. Notre plateforme s&apos;engage à révolutionner le marché des services
              à domicile en instaurant des standards élevés de qualité et de sécurité.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Nous ne sommes pas seulement un annuaire, nous sommes votre tiers de confiance. Chaque
              intervention est encadrée pour vous offrir une tranquillité d&apos;esprit totale.
            </p>
          </div>

          {/* Right: Feature cards 2x2 */}
          <div className="grid grid-cols-2 gap-5">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">{feature.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
