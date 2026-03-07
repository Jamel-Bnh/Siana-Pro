export default function VerificationSection() {
  return (
    <section className="py-10 bg-blue-50/60 px-4 lg:px-10">
      <div className="max-w-4xl mx-auto">
        {/* White card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 px-8 py-12 lg:px-14">

          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
              Sécurité avant tout
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Processus de Vérification Rigoureux
            </h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
              Nous ne laissons rien au hasard. Chaque prestataire Siana Pro passe par un
              processus de sélection strict en 4 étapes.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical center line — spans full height of steps */}
            <div className="absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-px bg-gray-200" />

            <div className="flex flex-col gap-0">

              {/* Step 1 — content LEFT, label RIGHT */}
              <div className="relative flex items-center min-h-22.5">
                <div className="flex-1 flex justify-end pr-8 text-right">
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Inscription et Dossier</p>
                    <p className="text-gray-400 text-xs mt-0.5">Analyse complète des documents d&apos;identité et professionnels.</p>
                  </div>
                </div>
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center border-[3px] border-white shadow-[0_0_0_2px_#e5e7eb]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 pl-8">
                  <span className="text-blue-600 font-semibold text-sm">Étape 1</span>
                </div>
              </div>

              {/* Step 2 — label LEFT, content RIGHT */}
              <div className="relative flex items-center min-h-22.5">
                <div className="flex-1 flex justify-end pr-8 text-right">
                  <span className="text-blue-600 font-semibold text-sm">Étape 2</span>
                </div>
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center border-[3px] border-white shadow-[0_0_0_2px_#e5e7eb]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zm-4 0a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 pl-8">
                  <p className="font-bold text-gray-900 text-sm">Entretien Individuel</p>
                  <p className="text-gray-400 text-xs mt-0.5">Entretien physique ou visio pour évaluer le professionnalisme.</p>
                </div>
              </div>

              {/* Step 3 — critical box LEFT, label RIGHT */}
              <div className="relative flex items-center min-h-27.5">
                <div className="flex-1 flex justify-end pr-8">
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-right w-full">
                    <p className="font-bold text-red-600 text-sm">Vérification B3 (Casier Judiciaire)</p>
                    <p className="text-red-400 text-xs mt-1 leading-relaxed">Contrôle systématique du bulletin n°3 pour garantir l&apos;intégrité.</p>
                  </div>
                </div>
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-red-500 flex items-center justify-center border-[3px] border-white shadow-[0_0_0_2px_#fecaca]">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4.5" y="4.5" width="11" height="4.5" rx="1.2" transform="rotate(-45 10 6.75)" />
                    <rect x="13" y="10" width="3" height="8" rx="1.1" transform="rotate(-45 14.5 14)" />
                    <rect x="5" y="19.5" width="10" height="1.8" rx="0.8" />
                  </svg>
                </div>
                <div className="flex-1 pl-8">
                  <span className="text-red-500 font-bold text-sm">Étape Critique</span>
                </div>
              </div>

              {/* Step 4 — label LEFT, content RIGHT */}
              <div className="relative flex items-center min-h-22.5">
                <div className="flex-1 flex justify-end pr-8 text-right">
                  <span className="text-blue-600 font-semibold text-sm">Étape 4</span>
                </div>
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center border-[3px] border-white shadow-[0_0_0_2px_#e5e7eb]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div className="flex-1 pl-8">
                  <p className="font-bold text-gray-900 text-sm">Formation et Charte</p>
                  <p className="text-gray-400 text-xs mt-0.5">Signature de la charte de qualité Siana Pro et onboarding.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



