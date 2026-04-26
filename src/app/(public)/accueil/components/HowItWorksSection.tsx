const steps = [
  {
    number: 1,
    title: "Décrivez votre besoin",
    description:
      "Sélectionnez le service et répondez à quelques questions simples.",
  },
  {
    number: 2,
    title: "Recevez des offres",
    description:
      "Comparez les profils et les devis des meilleurs artisans disponibles.",
  },
  {
    number: 3,
    title: "Réservez en ligne",
    description:
      "Choisissez votre artisan et fixez le rendez-vous qui vous convient.",
  },
  {
    number: 4,
    title: "Payez après travaux",
    description:
      "Le paiement est libéré uniquement lorsque vous êtes satisfait.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900">
            Comment ça marche ?
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div
                className={`w-14 h-14 rounded-full font-bold text-xl flex items-center justify-center mx-auto mb-5 ${
                  step.number === 1
                    ? "bg-blue-600 text-white border-[3px] border-white shadow-[0_0_0_2px_#e5e7eb]"
                    : "bg-white text-blue-600 border-2 border-blue-100 hover:bg-blue-600 hover:text-white"
                }`}
              >
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
