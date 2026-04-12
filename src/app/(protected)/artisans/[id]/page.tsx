"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { ShieldCheck, BadgeCheck } from "lucide-react";
import ArtisanProfileNavbar from "./components/ArtisanProfileNavbar";
import ArtisanIdentityCard from "./components/ArtisanIdentityCard";
import BookingSidebar from "./components/BookingSidebar";
import ReviewsPanel from "./components/ReviewsPanel";
import { useArtisanProfile } from "./hooks/useArtisanProfile";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const DEFAULT_TAGS = [
  "Reparation de fuites",
  "Installation sanitaire",
  "Chauffe-eau",
  "Depannage",
];

const SPECIALTY_TAGS: Record<string, string[]> = {
  plomberie: ["Reparation de fuites", "Installation sanitaire", "Chauffe-eau", "Debouchage"],
  electricite: ["Cablage", "Mise aux normes", "Eclairage", "Depannage"],
  chauffage: ["Installation", "Maintenance", "Depannage", "Reglage"],
  climatisation: ["Installation", "Maintenance", "Nettoyage", "Diagnostic"],
  peinture: ["Peinture interieure", "Peinture exterieure", "Preparation", "Finition"],
  platrerie: ["Pose plaques", "Faux plafonds", "Enduit", "Cloisons"],
  carrelage: ["Pose au sol", "Pose murale", "Jointoiement", "Finition"],
  menuiserie: ["Meuble sur mesure", "Reparation bois", "Pose", "Ajustement"],
  charpente: ["Structure bois", "Renforcement", "Montage", "Reparation"],
  couverture: ["Toiture", "Remplacement", "Etancheite", "Entretien"],
  maconnerie: ["Murs", "Chape", "Reprise", "Renovation"],
  jardinage: ["Entretien jardin", "Taille de haies", "Tonte", "Amenagement"],
  serrurerie: ["Ouverture de porte", "Remplacement", "Securisation", "Urgence"],
  vitrerie: ["Remplacement vitre", "Vitrage sur mesure", "Depannage", "Pose"],
  isolation: ["Thermique", "Acoustique", "Combles", "Murale"],
  etancheite: ["Toiture", "Terrasse", "Facade", "Protection"],
  ramonnage: ["Conduit", "Cheminee", "Evacuation", "Entretien"],
};

function parseArtisanId(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function getTagsFromSpecialty(specialty?: string) {
  const key = (specialty || "").toLowerCase().trim();
  return SPECIALTY_TAGS[key] || DEFAULT_TAGS;
}

export default function ProtectedArtisanProfilePage() {
  const params = useParams();
  const artisanId = parseArtisanId(params?.id);

  const {
    artisan,
    pricing,
    reviews,
    loading,
    error,
    selectedDate,
    selectedSlot,
    setSelectedDate,
    setSelectedSlot,
    effectiveBasePrice,
    bookingBusy,
    bookingMessage,
    requestQuote,
  } = useArtisanProfile(artisanId);

  const tags = useMemo(
    () => getTagsFromSpecialty(artisan?.specialty).slice(0, 4),
    [artisan?.specialty],
  );

  const portfolioImages = useMemo(() => {
    const seeded = [
      artisan?.cover_image || "",
      getStaticAssetUrl("/Service-P/Plombier.jpg"),
      getStaticAssetUrl("/Service-P/technicien.avif"),
      getStaticAssetUrl("/accueil/service-plomberie.png"),
    ];

    const unique = seeded.filter((src, index) => src && seeded.indexOf(src) === index);
    return unique.slice(0, 4);
  }, [artisan?.cover_image]);

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <ArtisanProfileNavbar />

      <main className="mx-auto w-full max-w-330 px-4 py-6 lg:px-8">
        <nav className="mb-4 text-sm text-[#6b7da0]">
          <Link href="/" className="hover:text-[#2a5acb]">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/artisans" className="hover:text-[#2a5acb]">Profil artisan</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-[#1e3258]">{artisan?.name || "Detail"}</span>
        </nav>

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              <div className="h-50 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
              <div className="h-45 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
              <div className="h-45 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
              <div className="h-80 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
            </div>
            <div className="h-80 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
          </div>
        ) : error || !artisan ? (
          <section className="rounded-2xl border border-[#e1e6ef] bg-white p-8 text-center">
            <h1 className="text-2xl font-bold text-[#152341]">Profil introuvable</h1>
            <p className="mt-2 text-sm text-[#5f7296]">{error || "Impossible de charger cet artisan."}</p>
            <Link
              href="/artisans"
              className="mt-5 inline-flex rounded-lg bg-[#1f4fbf] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a46aa]"
            >
              Retour a la liste
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              <ArtisanIdentityCard artisan={artisan} tags={tags} />

              <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
                <h2 className="text-[28px] font-extrabold text-[#111a2d]">A propos</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#415575]">
                  {artisan.description?.trim() || "Professionnel experimente, engage pour des interventions propres, rapides et durables partout en Tunisie."}
                </p>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl bg-[#f8faff] p-3">
                    <p className="inline-flex items-center gap-2 text-sm font-bold text-[#1f3156]">
                      <ShieldCheck className="h-4 w-4 text-[#1f4fbf]" />
                      Identite verifiee
                    </p>
                    <p className="mt-1 text-xs text-[#5d7196]">Pieces validées et profil controle.</p>
                  </div>
                  <div className="rounded-xl bg-[#f8faff] p-3">
                    <p className="inline-flex items-center gap-2 text-sm font-bold text-[#1f3156]">
                      <BadgeCheck className="h-4 w-4 text-[#1f4fbf]" />
                      Assurance Pro
                    </p>
                    <p className="mt-1 text-xs text-[#5d7196]">Couverture active pour vos travaux.</p>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[28px] font-extrabold text-[#111a2d]">Portfolio</h2>
                  <button type="button" className="text-sm font-semibold text-[#2a5acb] hover:underline">
                    Voir tout
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {portfolioImages.map((src) => (
                    <div key={src} className="h-30 overflow-hidden rounded-lg bg-[#dbe3f1]">
                      <img src={src} alt="Portfolio artisan" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </section>

              <ReviewsPanel
                reviews={reviews}
                fallbackAverage={artisan.rating || 0}
                fallbackCount={artisan.reviews || 0}
              />
            </div>

            <BookingSidebar
              price={effectiveBasePrice}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              onDateChange={setSelectedDate}
              onSlotChange={setSelectedSlot}
              onSubmit={() => {
                void requestQuote();
              }}
              busy={bookingBusy}
              message={bookingMessage || (pricing.length > 0 ? `${pricing.length} options tarifaires disponibles` : null)}
            />
          </div>
        )}
      </main>

      <footer className="mt-10 border-t border-[#e3e8f2] bg-white py-5 text-center text-xs text-[#7d8da8]">
        © 2026 Siana Pro. Tous droits reserves.
      </footer>
    </div>
  );
}
