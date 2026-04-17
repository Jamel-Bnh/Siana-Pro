export default function ConfidentialitePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#101828]">Politique de confidentialite</h1>

      <div className="mt-8 space-y-4 rounded-2xl border border-[#d9e3f4] bg-white p-6 shadow-sm text-sm leading-6 text-[#344054]">
        <p>
          Siana Pro collecte uniquement les donnees necessaires au fonctionnement du service,
          notamment les informations de compte, de reservation et de facturation.
        </p>
        <p>
          Vos donnees ne sont pas vendues. Elles sont utilisees pour assurer la securite,
          ameliorer la qualite de service et permettre le suivi de vos demandes.
        </p>
        <p>
          Vous pouvez demander la mise a jour ou la suppression de vos donnees en contactant
          le support de la plateforme.
        </p>
      </div>
    </main>
  );
}
