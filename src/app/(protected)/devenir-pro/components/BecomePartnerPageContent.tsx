"use client";

import Link from "next/link";

import StatusBadge from "./StatusBadge";
import GallerySection from "./form/GallerySection";
import PublicInfoSection from "./form/PublicInfoSection";
import VerificationDocsSection from "./form/VerificationDocsSection";
import { useBecomePartner } from "../hooks/useBecomePartner";

export default function BecomePartnerPageContent() {
  const {
    categories,
    currentRequest,
    form,
    assetFiles,
    assetUrls,
    portfolioFiles,
    loading,
    submitting,
    feedback,
    error,
    updateField,
    setAssetFile,
    setPortfolioFiles,
    submit,
  } = useBecomePartner();

  const isApproved = currentRequest?.verification_status === "approved";

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <div className="space-y-4 rounded-3xl border border-[#e4e7ec] bg-white p-6">
          <div className="h-8 w-56 skeleton-alive rounded-xl bg-[#e4e7ec]" />
          <div className="h-4 w-full skeleton-alive rounded bg-[#e4e7ec]" />
          <div className="h-4 w-2/3 skeleton-alive rounded bg-[#e4e7ec]" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
      <section className="rounded-3xl border border-[#dbe4f2] bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f4fbf]">
              Demande partenaire
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#111a2d]">
              Devenez artisan partenaire sur Siana Pro
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#52627f]">
              Remplissez les informations publiques de votre fiche artisan puis
              importez les images demandees. Un administrateur validera ensuite
              votre demande.
            </p>
          </div>

          {currentRequest ? (
            <StatusBadge status={currentRequest.verification_status} />
          ) : null}
        </div>

        {currentRequest ? (
          <div className="mt-5 rounded-2xl border border-[#e4e7ec] bg-[#f8faff] p-4">
            <p className="text-sm font-semibold text-[#1d2939]">
              Derniere mise a jour :{" "}
              {new Date(currentRequest.updated_at * 1000).toLocaleDateString(
                "fr-TN",
              )}
            </p>
            {currentRequest.admin_note?.trim() ? (
              <p className="mt-2 text-sm text-[#52627f]">
                Note admin : {currentRequest.admin_note.trim()}
              </p>
            ) : null}
          </div>
        ) : null}

        {feedback ? (
          <p className="mt-5 rounded-2xl border border-[#abefc6] bg-[#ecfdf3] px-4 py-3 text-sm text-[#067647]">
            {feedback}
          </p>
        ) : null}

        {error ? (
          <p className="mt-5 rounded-2xl border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-sm text-[#b42318]">
            {error}
          </p>
        ) : null}

        {isApproved ? (
          <div className="mt-6 rounded-2xl border border-[#c7d7fe] bg-[#eef4ff] p-5 text-sm text-[#29447a]">
            <p className="font-semibold">Votre demande a deja ete approuvee.</p>
            <p className="mt-2">
              Vous pouvez maintenant utiliser l&apos;espace artisan. Si votre
              session n&apos;affiche pas encore le nouveau role,
              reconnectez-vous.
            </p>
            <Link
              href="/espace-artisan"
              className="mt-4 inline-flex rounded-lg bg-[#1f4fbf] px-4 py-2 font-semibold text-white hover:bg-[#1a46aa]"
            >
              Aller a l&apos;espace artisan
            </Link>
          </div>
        ) : (
          <form
            className="mt-6 space-y-8"
            onSubmit={(event) => {
              event.preventDefault();
              void submit();
            }}
          >
            <PublicInfoSection
              categories={categories}
              form={form}
              updateField={updateField}
            />

            <GallerySection
              coverImageFile={assetFiles.coverImage}
              coverImageUrl={assetUrls.coverImage}
              onCoverImageChange={(file) => setAssetFile("coverImage", file)}
              portfolioFiles={portfolioFiles}
              portfolioUrls={assetUrls.portfolioImages}
              onPortfolioFilesChange={setPortfolioFiles}
            />

            <VerificationDocsSection
              patenteDocumentFile={assetFiles.patenteDocument}
              patenteDocumentUrl={assetUrls.patenteDocument}
              cinFrontFile={assetFiles.cinFront}
              cinFrontUrl={assetUrls.cinFront}
              cinBackFile={assetFiles.cinBack}
              cinBackUrl={assetUrls.cinBack}
              onPatenteDocumentChange={(file) =>
                setAssetFile("patenteDocument", file)
              }
              onCinFrontChange={(file) => setAssetFile("cinFront", file)}
              onCinBackChange={(file) => setAssetFile("cinBack", file)}
            />

            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold text-white ${
                submitting
                  ? "cursor-wait bg-[#8ba6e1]"
                  : "bg-[#1f4fbf] hover:bg-[#1a46aa]"
              }`}
            >
              {submitting
                ? "Envoi en cours..."
                : currentRequest
                  ? "Mettre a jour ma demande"
                  : "Envoyer ma demande"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
