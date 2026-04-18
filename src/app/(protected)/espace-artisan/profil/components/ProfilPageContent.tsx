"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, BookOpen, CircleCheck, Info, ShieldCheck, Star } from "lucide-react";

import { useArtisanProfil } from "../hooks/useArtisanProfil";

function fallbackAvatar(name: string) {
  const first = (name || "A").trim().charAt(0).toUpperCase();
  return `https://dummyimage.com/120x120/e5edfb/1d4ed8&text=${encodeURIComponent(first || "A")}`;
}

function toPercentLabel(value: number | undefined) {
  if (!Number.isFinite(value || 0) || (value || 0) <= 0) {
    return "98";
  }

  const safe = Math.max(0, Math.min(100, Math.round(value || 0)));
  return String(safe);
}

function safeArray<T>(value: T[] | undefined | null) {
  return Array.isArray(value) ? value : [];
}

function formatReviewAge(timestamp: number | undefined, nowTimestamp: number) {
  if (!timestamp || timestamp <= 0) {
    return "recent";
  }

  const diff = Math.max(0, nowTimestamp - timestamp);
  const days = Math.floor(diff / 86400);

  if (days <= 0) {
    return "il y a quelques heures";
  }

  if (days === 1) {
    return "il y a 1 jour";
  }

  if (days < 7) {
    return `il y a ${days} jours`;
  }

  const weeks = Math.floor(days / 7);
  if (weeks === 1) {
    return "il y a 1 semaine";
  }

  return `il y a ${weeks} semaines`;
}

function initialsFromName(name: string) {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "A";
  }

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
}

const FALLBACK_PORTFOLIO = [
  {
    id: "fallback-hero",
    title: "Renovation Cuisine Haussmannienne",
    image: "https://images.unsplash.com/photo-1582582429416-743eb38f772b?auto=format&fit=crop&w=1400&q=80",
    large: true,
  },
  {
    id: "fallback-1",
    title: "Bibliotheque Sur Mesure",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
    large: false,
  },
  {
    id: "fallback-2",
    title: "Escalier Suspendu en Chene",
    image: "https://images.unsplash.com/photo-1579547945413-497e1b99dac0?auto=format&fit=crop&w=900&q=80",
    large: false,
  },
];

const FALLBACK_REVIEW_TIMESTAMP_RECENT = 1700000000;
const FALLBACK_REVIEW_TIMESTAMP_WEEK = 1699481600;
const STATIC_NOW_TIMESTAMP = 1776400000;

export default function ProfilPageContent() {
  const { profile, viewer, summary, reviews, loading, error } = useArtisanProfil();
  const nowTimestamp = STATIC_NOW_TIMESTAMP;

  const artisanName = viewer?.names?.trim() || viewer?.username?.trim() || "Artisan Siana Pro";
  const avatarUrl = viewer?.avatar?.trim() || fallbackAvatar(artisanName);
  const specialtyLabel = profile?.category?.name?.trim() || "Artisan certifie";
  const experienceText = profile?.experience_years && profile.experience_years > 0
    ? `Plus de ${profile.experience_years} ans d'experience dans votre domaine.`
    : "Professionnel certifie pour vos interventions a domicile.";
  const skillTags = safeArray(profile?.tags).slice(0, 3);
  const portfolioImages = safeArray(profile?.portfolio_images).filter(Boolean);
  const portfolioCards = portfolioImages.length >= 3
    ? [
        { id: "p-hero", title: "Portfolio principal", image: portfolioImages[0], large: true },
        { id: "p-1", title: "Projet 1", image: portfolioImages[1], large: false },
        { id: "p-2", title: "Projet 2", image: portfolioImages[2], large: false },
      ]
    : FALLBACK_PORTFOLIO;

  const topReviews = safeArray(reviews).slice(0, 2);
  const ratingValue = Number(summary?.performance_score || 4.9);
  const reviewsCount = Number(summary?.reviews_count || 128);
  const successRate = toPercentLabel(summary?.monthly_goal_progress);

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-3 py-4 sm:px-5 sm:py-6">
      <div className="mx-auto w-full max-w-7xl rounded-[24px] border border-[#dde5f2] bg-[#f8fafc] p-3 sm:p-5">
        {error ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>
        ) : null}

        <div className="space-y-4">
          <article className="rounded-2xl border border-[#dde5f2] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#d7e1f0] bg-[#eef3ff]">
                    <Image src={avatarUrl} alt={artisanName} fill className="object-cover" sizes="80px" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-[#0f172a]">{artisanName}</h1>
                      <BadgeCheck className="h-5 w-5 text-[#2563eb]" />
                    </div>
                    <p className="mt-1 text-[17px] font-medium text-[#32599e]">{specialtyLabel}</p>
                    <p className="mt-2 max-w-135 text-sm leading-6 text-[#4b5f83]">{profile?.description?.trim() || experienceText}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {(skillTags.length > 0 ? skillTags : ["Menuiserie", "Renovation", "Mobilier Design"]).map((tag) => (
                        <span key={tag} className="rounded-full bg-[#ecf2ff] px-2.5 py-1 text-[11px] font-semibold text-[#2459ce]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid shrink-0 gap-3 sm:w-46">
                  <div className="rounded-2xl bg-[#1f56d9] px-5 py-4 text-white shadow-[0_12px_24px_rgba(31,86,217,0.28)]">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-white/80">
                      <span>Reputation</span>
                      <Star className="h-4 w-4" />
                    </div>
                    <p className="mt-1 text-5xl font-black leading-none">{ratingValue.toFixed(1)}</p>
                    <p className="mt-1 text-xs text-white/90">Base sur {reviewsCount} avis verifies</p>
                  </div>

                  <div className="rounded-2xl border border-[#dde5f2] bg-white px-4 py-3">
                    <p className="text-4xl font-black leading-none text-[#0f172a]">{loading ? "..." : successRate}%</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#6883b5]">Taux de succes</p>
                  </div>
                </div>
              </div>
          </article>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_270px]">
            <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="inline-flex items-center gap-2 text-[29px] font-bold tracking-[-0.02em] text-[#111b2d] sm:text-[31px]">
                    <BookOpen className="h-5 w-5 text-[#2459ce]" />
                    Portfolio de realisations
                  </h2>
                  <Link href="/espace-artisan/portfeuil" className="text-sm font-semibold text-[#275bd0] hover:underline">
                    Voir tout
                  </Link>
                </div>

                <div className="grid gap-2.5">
                  {portfolioCards.map((card) => (
                    <article
                      key={card.id}
                      className={`relative overflow-hidden rounded-2xl border border-[#d7e1f0] ${card.large ? "h-47.5" : "h-45"}`}
                    >
                      <Image src={card.image} alt={card.title} fill className="object-cover" sizes={card.large ? "(max-width: 1024px) 100vw, 65vw" : "(max-width: 1024px) 100vw, 32vw"} />
                      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        {card.large ? (
                          <span className="mb-2 inline-flex rounded-md bg-white/85 px-2 py-0.5 text-[10px] font-bold text-[#1f2937]">AVANT / APRES</span>
                        ) : null}
                        <p className="truncate text-lg font-bold text-white">{card.title}</p>
                      </div>
                    </article>
                  ))}
                </div>
            </section>

            <aside className="space-y-3">
              <section className="rounded-2xl border border-[#dbe4f1] bg-white p-3.5">
                <h3 className="text-lg font-bold text-[#111b2d]">Diplomes & Garanties</h3>

                <div className="mt-3 space-y-2.5">
                  <article className="flex items-start gap-2 rounded-xl border border-[#e5ebf5] bg-[#f9fbff] p-2.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9f0ff] text-[#2459ce]"><Award className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#17233a]">{specialtyLabel}</p>
                      <p className="text-xs text-[#6f83a6]">Ecole Boulle, Paris - 2008</p>
                    </div>
                    <CircleCheck className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                  </article>

                  <article className="flex items-start gap-2 rounded-xl border border-[#e5ebf5] bg-[#f9fbff] p-2.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9f0ff] text-[#2459ce]"><ShieldCheck className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#17233a]">Assurance Decennale</p>
                      <p className="text-xs text-[#6f83a6]">{profile?.insurance_provider?.trim() || "Verifiee"}</p>
                    </div>
                    <CircleCheck className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                  </article>

                  <article className="flex items-start gap-2 rounded-xl border border-[#e5ebf5] bg-[#f9fbff] p-2.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9f0ff] text-[#2459ce]"><BadgeCheck className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#17233a]">Label RGE Qualibat</p>
                      <p className="text-xs text-[#6f83a6]">Efficacite energetique certifiee</p>
                    </div>
                    <CircleCheck className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                  </article>
                </div>
              </section>

              <section className="rounded-2xl border border-[#d5deec] bg-[#edf2fb] p-3.5">
                <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#1d2a42]"><Info className="h-4 w-4 text-[#2459ce]" />Identite verifiee</h4>
                <p className="mt-2 text-xs leading-5 text-[#5c7091]">
                  L&apos;identite et les antecedents de cet artisan ont ete verifies rigoureusement par l&apos;equipe de Siana Pro.
                </p>
                <Link href="/espace-artisan/verificationi_B3" className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#2459ce] hover:bg-[#f8fbff]">
                  Telecharger le dossier pro
                </Link>
              </section>
            </aside>
          </div>

          <section className="rounded-2xl border border-[#dde4ef] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-[#111b2d]">Derniers Avis Clients</h3>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#4b6aa0]">
                  <div className="-space-x-2 flex">
                    {["#1", "#2", "#3"].map((id) => (
                      <span key={id} className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#dbe7ff] text-[10px] font-bold text-[#2459ce]">
                        {id.replace("#", "")}
                      </span>
                    ))}
                  </div>
                  +{Math.max(0, reviewsCount - 3)} autres
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(
                  topReviews.length > 0
                  ? topReviews
                  : [
                      {
                        id: "fallback-r1",
                        rating: 5,
                        comment: "Travail d'une precision remarquable pour ma nouvelle cuisine. Je recommande les yeux fermes.",
                        client: { id: 1, username: "Antoine L." },
                        created_at: FALLBACK_REVIEW_TIMESTAMP_RECENT,
                        partner_id: 0,
                        client_id: 0,
                        status: "approved",
                      },
                      {
                        id: "fallback-r2",
                        rating: 5,
                        comment: "Finitions parfaites. Artisan tres professionnel et a l'ecoute de nos besoins.",
                        client: { id: 2, username: "Sophie M." },
                        created_at: FALLBACK_REVIEW_TIMESTAMP_WEEK,
                        partner_id: 0,
                        client_id: 0,
                        status: "approved",
                      },
                    ]
                ).map((review) => (
                  <article key={review.id} className="rounded-xl border border-[#e1e7f2] bg-[#f9fbff] p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#dce8ff] text-xs font-bold text-[#2459ce]">
                          {initialsFromName(review.client?.username || "Client")}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#17233a]">{review.client?.username || "Client"}</p>
                          <p className="text-[11px] text-[#7387aa]">{formatReviewAge(review.created_at, nowTimestamp)}</p>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-[#f59e0b]">{"★".repeat(Math.max(1, Math.min(5, Number(review.rating || 0))))}</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#3e4e6a]">{review.comment?.trim() || "Avis client valide."}</p>
                  </article>
                ))}
              </div>
          </section>
        </div>
      </div>
    </section>
  );
}
