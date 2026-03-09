const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        <path d="M9 12.75L11.25 15 15 9.75" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    title: "Artisans de Confiance",
    description:
      "Chaque professionnel est rigoureusement sélectionné : identité, casier judiciaire (B3) et compétences vérifiés.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    ),
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    title: "Transparence Totale",
    description:
      "Pas de surprises. Obtenez un devis clair avant le début des travaux. Payez une fois le travail terminé et validé.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    title: "Garantie Siana",
    description:
      "En cas de problème, nous intervenons. Tous les travaux réalisés via Siana Pro sont couverts par notre garantie de satisfaction.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Pourquoi choisir Siana Pro ?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm">
            Nous nous engageons à fournir une expérience de service à domicile sans stress, sécurisée et
            professionnelle.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-left">
              <div
                className={`w-12 h-12 rounded-full ${feature.iconBg} ${feature.iconColor} flex items-center justify-center mb-4`}
              >
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
