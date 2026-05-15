"use client";

import Link from "next/link";
import { toast } from "sonner";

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
    cancelling,
    feedback,
    error,
    updateField,
    setAssetFile,
    setPortfolioFiles,
    submit,
    cancelRequest,
  } = useBecomePartner();

  const isApproved = currentRequest?.verification_status === "approved";
  const isPending = currentRequest?.verification_status === "pending";

  const handleCancelRequest = () => {
    if (submitting || cancelling) {
      return;
    }

    if (
      window.confirm(
        "Annuler cette demande ? Vous pourrez en soumettre une nouvelle plus tard.",
      )
    ) {
      void cancelRequest()
        .then(() => toast.success("Demande annulée."))
        .catch((err) =>
          toast.error(
            err instanceof Error ? err.message : "Erreur lors de l'annulation.",
          ),
        );
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <section className="rounded-3xl border border-[#dbe4f2] bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="w-full max-w-3xl space-y-3">
              <div className="h-4 w-40 rounded bg-[#e4e7ec] skeleton-alive" />
              <div className="h-9 w-full max-w-xl rounded-xl bg-[#e4e7ec] skeleton-alive" />
              <div className="h-4 w-full rounded bg-[#e4e7ec] skeleton-alive" />
              <div className="h-4 w-5/6 rounded bg-[#e4e7ec] skeleton-alive" />
            </div>
            <div className="h-7 w-28 rounded-full bg-[#e4e7ec] skeleton-alive" />
          </div>

          <div className="mt-5 rounded-2xl border border-[#e4e7ec] bg-[#f8faff] p-4 space-y-2">
            <div className="h-4 w-60 rounded bg-[#e4e7ec] skeleton-alive" />
            <div className="h-3 w-2/3 rounded bg-[#e4e7ec] skeleton-alive" />
          </div>

          <div className="mt-6 space-y-8">
            <section className="space-y-4">
              <div className="space-y-2">
                <div className="h-6 w-52 rounded bg-[#e4e7ec] skeleton-alive" />
                <div className="h-4 w-3/4 rounded bg-[#e4e7ec] skeleton-alive" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="h-11 rounded-xl bg-[#e4e7ec] skeleton-alive" />
                <div className="h-11 rounded-xl bg-[#e4e7ec] skeleton-alive" />
                <div className="h-11 rounded-xl bg-[#e4e7ec] skeleton-alive" />
              </div>
              <div className="h-28 rounded-xl bg-[#e4e7ec] skeleton-alive" />
              <div className="h-11 rounded-xl bg-[#e4e7ec] skeleton-alive" />
            </section>

            <section className="space-y-4">
              <div className="space-y-2">
                <div className="h-6 w-44 rounded bg-[#e4e7ec] skeleton-alive" />
                <div className="h-4 w-2/3 rounded bg-[#e4e7ec] skeleton-alive" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="h-56 rounded-2xl bg-[#e4e7ec] skeleton-alive" />
                <div className="h-56 rounded-2xl bg-[#e4e7ec] skeleton-alive" />
              </div>
            </section>

            <section className="space-y-4">
              <div className="space-y-2">
                <div className="h-6 w-56 rounded bg-[#e4e7ec] skeleton-alive" />
                <div className="h-4 w-4/5 rounded bg-[#e4e7ec] skeleton-alive" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="h-56 rounded-2xl bg-[#e4e7ec] skeleton-alive" />
                <div className="h-56 rounded-2xl bg-[#e4e7ec] skeleton-alive" />
                <div className="h-56 rounded-2xl bg-[#e4e7ec] skeleton-alive" />
              </div>
            </section>

            <div className="flex items-center gap-3">
              <div className="h-11 w-48 rounded-xl bg-[#e4e7ec] skeleton-alive" />
              <div className="h-11 w-44 rounded-xl bg-[#e4e7ec] skeleton-alive" />
            </div>
          </div>
        </section>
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

        {isPending ? (
          <div className="mt-5 rounded-2xl border border-[#fedf89] bg-[#fffaeb] px-4 py-3 text-sm text-[#7a4b10]">
            <p className="font-semibold">Statut: En attente de validation.</p>
            <p className="mt-1">
              Vous pouvez encore mettre a jour les informations ci-dessous ou
              annuler la demande.
            </p>
          </div>
        ) : null}

        {/* Feedback and error messages now shown via toast */}
        {feedback ? toast.success(feedback) : null}
        {error ? toast.error(error) : null}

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

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitting || cancelling}
                className={`inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold text-white ${
                  submitting || cancelling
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

              {isPending ? (
                <button
                  type="button"
                  onClick={handleCancelRequest}
                  disabled={submitting || cancelling}
                  className={`inline-flex h-11 items-center justify-center rounded-xl border px-5 text-sm font-semibold transition-colors ${
                    submitting || cancelling
                      ? "cursor-wait border-[#e0b9b7] bg-[#f6e7e6] text-[#c08b89]"
                      : "border-[#f3b8b5] bg-[#fff1f0] text-[#b42318] hover:bg-[#ffe4e2]"
                  }`}
                >
                  {cancelling ? "Annulation..." : "Annuler la demande"}
                </button>
              ) : null}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
