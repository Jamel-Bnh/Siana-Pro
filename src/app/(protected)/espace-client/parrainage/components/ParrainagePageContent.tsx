"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CircleCheckBig,
  Clock3,
  Copy,
  Link2,
  Mail,
  MessageCircle,
  Wallet,
} from "lucide-react";

import { fetchReferralDashboard } from "@/lib/referrals";
import type { ReferralDashboard, ReferralInviteItem } from "@/types/referrals";

function formatMoney(value: number) {
  return Number(value ?? 0).toLocaleString("fr-TN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatDate(timestamp: number | undefined) {
  if (!timestamp) {
    return "Date inconnue";
  }

  return new Date(timestamp * 1000).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
  });
}

function statusLabel(invite: ReferralInviteItem) {
  if (invite.status === "completed") {
    return `+${formatMoney(invite.reward_amount)} TND`;
  }

  return "En attente de service";
}

export default function ParrainagePageContent() {
  const [dashboard, setDashboard] = useState<ReferralDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchReferralDashboard();
        if (!active) {
          return;
        }

        setDashboard(response);
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : "Impossible de charger votre espace de parrainage.",
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const shareMessage = useMemo(() => {
    if (!dashboard) {
      return "";
    }

    return `Rejoins Siana Pro avec mon lien: ${dashboard.invite_url}`;
  }, [dashboard]);

  async function copyText(text: string, successText: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFlash(successText);
    } catch {
      setFlash("Impossible de copier automatiquement.");
    }

    window.setTimeout(() => {
      setFlash(null);
    }, 1800);
  }

  function openShare(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (loading) {
    return (
      <section
        aria-busy="true"
        className="mx-auto min-h-[72vh] w-full max-w-6xl px-2 py-3 sm:px-4 lg:px-6"
      >
        <div className="space-y-3">
          <div className="h-9 w-72 rounded-lg bg-[#e3ebfa] skeleton-alive" />
          <div className="h-4 w-full max-w-2xl rounded bg-[#e3ebfa] skeleton-alive" />
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[1.65fr_0.9fr]">
          <article className="rounded-3xl bg-[#f7f9ff] p-5 shadow-[0_12px_30px_rgba(26,73,168,0.09)]">
            <div className="h-6 w-44 rounded bg-[#d9e5fb] skeleton-alive" />

            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
              <div className="h-20 flex-1 rounded-2xl bg-white border border-dashed border-[#c9d7f0] px-4 py-3">
                <div className="h-10 w-56 rounded bg-[#e6eefc] skeleton-alive" />
              </div>

              <div className="h-12 w-full rounded-xl bg-[#d9e5fb] md:w-44 skeleton-alive" />
            </div>

            <div className="mt-3 h-11 w-56 rounded-xl bg-[#d9e5fb] skeleton-alive" />

            <div className="mt-6 border-t border-[#e0e7f5] pt-4">
              <div className="h-3 w-28 rounded bg-[#d9e5fb] skeleton-alive" />
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="h-10 w-28 rounded-full bg-[#d9e5fb] skeleton-alive" />
                <div className="h-10 w-28 rounded-full bg-[#d9e5fb] skeleton-alive" />
                <div className="h-10 w-24 rounded-full bg-[#d9e5fb] skeleton-alive" />
              </div>
            </div>
          </article>

          <article className="rounded-3xl bg-[linear-gradient(140deg,#1f66d8_0%,#244ec0_100%)] p-5">
            <div className="h-5 w-28 rounded bg-white/25 skeleton-alive" />
            <div className="mt-3 h-12 w-40 rounded bg-white/30 skeleton-alive" />
            <div className="mt-2 h-4 w-48 rounded bg-white/20 skeleton-alive" />
            <div className="mt-6 h-11 w-full rounded-full bg-white/30 skeleton-alive" />
          </article>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
            <div className="h-7 w-52 rounded bg-[#e8eef9] skeleton-alive" />
            <div className="mt-4 space-y-4">
              <div className="h-14 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
              <div className="h-14 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
              <div className="h-14 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
            </div>
          </article>

          <article className="rounded-3xl bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
            <div className="h-7 w-56 rounded bg-[#e8eef9] skeleton-alive" />
            <div className="mt-4 space-y-3">
              <div className="h-16 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
              <div className="h-16 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
              <div className="h-16 rounded-2xl bg-[#f2f6ff] skeleton-alive" />
            </div>
          </article>
        </div>

        <article className="mt-6 rounded-3xl bg-[linear-gradient(120deg,#2446ab_0%,#3c58cc_100%)] px-6 py-5">
          <div className="h-8 w-72 rounded bg-white/25 skeleton-alive" />
          <div className="mt-2 h-4 w-80 rounded bg-white/20 skeleton-alive" />
          <div className="mt-4 h-11 w-52 rounded-full bg-white/35 skeleton-alive" />
        </article>
      </section>
    );
  }

  if (error || !dashboard) {
    return (
      <section className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">
        {error ?? "Une erreur est survenue."}
      </section>
    );
  }

  const latestInvites = dashboard.invites.slice(0, 4);

  return (
    <section className="mx-auto min-h-[72vh] w-full max-w-6xl px-2 py-3 sm:px-4 lg:px-6">
      {flash ? (
        <div className="mb-4 rounded-xl bg-[#152548] px-4 py-2 text-sm text-white">
          {flash}
        </div>
      ) : null}

      <header>
        <h1 className="text-4xl font-extrabold tracking-[-0.02em] text-[#111827]">
          Parrainez vos proches
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5b74a3]">
          Offrez 20 TND a vos amis et recevez 20 TND de credit Siana Pro a
          chaque parrainage valide.
        </p>
      </header>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.65fr_0.9fr]">
        <article className="rounded-3xl bg-[#f7f9ff] p-5 shadow-[0_12px_30px_rgba(26,73,168,0.09)]">
          <p className="text-lg font-bold text-[#18284d]">Votre code unique</p>

          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1 rounded-2xl border border-dashed border-[#c9d7f0] bg-white px-4 py-3">
              <p className="text-[33px] font-black tracking-[0.08em] text-[#1f5fd4]">
                {dashboard.referral_code}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                copyText(dashboard.referral_code, "Code de parrainage copie")
              }
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#8f341e] px-4 text-sm font-semibold text-white hover:bg-[#7e2d1a]"
            >
              <Copy className="h-4 w-4" />
              Copier le code
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              copyText(dashboard.invite_url, "Lien d'invitation copie")
            }
            className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#d2def4] bg-white px-4 text-sm font-semibold text-[#1c4a95] hover:bg-[#eef3ff]"
          >
            <Link2 className="h-4 w-4" />
            Copier le lien d&apos;invitation
          </button>

          <div className="mt-6 border-t border-[#e0e7f5] pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7d90b8]">
              Partage rapide
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openShare(
                    `https://wa.me/?text=${encodeURIComponent(shareMessage)}`,
                  )
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#4ac959] px-4 text-sm font-semibold text-white hover:bg-[#3eb04b]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </button>

              <button
                type="button"
                onClick={() =>
                  openShare(`sms:?body=${encodeURIComponent(shareMessage)}`)
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#1b75e7] px-4 text-sm font-semibold text-white hover:bg-[#1667cb]"
              >
                <MessageCircle className="h-4 w-4" />
                Message
              </button>

              <button
                type="button"
                onClick={() =>
                  openShare(
                    `mailto:?subject=${encodeURIComponent(
                      "Invitation Siana Pro",
                    )}&body=${encodeURIComponent(shareMessage)}`,
                  )
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#111827] px-4 text-sm font-semibold text-white hover:bg-[#0b1220]"
              >
                <Mail className="h-4 w-4" />
                Email
              </button>
            </div>
          </div>
        </article>

        <article className="rounded-3xl bg-[linear-gradient(140deg,#1f66d8_0%,#244ec0_100%)] p-5 text-white shadow-[0_12px_30px_rgba(22,71,170,0.34)]">
          <p className="inline-flex items-center gap-2 text-base text-white/90">
            <Wallet className="h-4 w-4" />
            Mes gains
          </p>

          <p className="mt-3 text-[44px] font-black leading-none tracking-[-0.02em]">
            {formatMoney(dashboard.wallet_balance)}
            <span className="ml-2 text-2xl font-bold">TND</span>
          </p>

          <p className="mt-2 text-sm text-white/85">
            {dashboard.completed_count} parrainage
            {dashboard.completed_count > 1 ? "s" : ""} valide
            {dashboard.completed_count > 1 ? "s" : ""}
          </p>

          <button
            type="button"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-[#1b4db6] hover:bg-[#edf2ff]"
          >
            Utiliser mes credits
          </button>
        </article>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-2xl font-bold text-[#121e36]">
            Comment ca marche ?
          </h2>

          <ol className="mt-4 space-y-4 text-sm text-[#526993]">
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e4eeff] text-xs font-bold text-[#2058bf]">
                1
              </span>
              <div>
                <p className="font-semibold text-[#16284e]">
                  Partagez votre code
                </p>
                <p>
                  Envoyez votre code unique via SMS, email ou reseaux sociaux.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e4eeff] text-xs font-bold text-[#2058bf]">
                2
              </span>
              <div>
                <p className="font-semibold text-[#16284e]">
                  Ils deviennent partenaires
                </p>
                <p>
                  Le parrainage reste en attente jusqu&apos;a validation de leur
                  profil artisan.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e4eeff] text-xs font-bold text-[#2058bf]">
                3
              </span>
              <div>
                <p className="font-semibold text-[#16284e]">
                  Vous gagnez 20 TND
                </p>
                <p>
                  Des qu&apos;un filleul est approuve en tant qu&apos;artisan,
                  votre wallet est credite automatiquement.
                </p>
              </div>
            </li>
          </ol>
        </article>

        <article className="rounded-3xl bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-2xl font-bold text-[#121e36]">
            Derniers parrainages
          </h2>

          <div className="mt-4 space-y-3">
            {latestInvites.length ? (
              latestInvites.map((invite) => {
                const completed = invite.status === "completed";

                return (
                  <div
                    key={invite.id}
                    className="flex items-center justify-between rounded-2xl bg-[#f4f7ff] px-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {completed ? (
                          <CircleCheckBig className="h-4 w-4 shrink-0 text-[#22a06b]" />
                        ) : (
                          <Clock3 className="h-4 w-4 shrink-0 text-[#d97917]" />
                        )}
                        <p className="truncate text-sm font-semibold text-[#152548]">
                          {invite.name}
                        </p>
                      </div>

                      <p className="mt-1 text-xs text-[#6a81ad]">
                        {completed
                          ? `Complete le ${formatDate(invite.completed_at)}`
                          : "En attente de service"}
                      </p>
                    </div>

                    <p
                      className={
                        completed
                          ? "text-sm font-bold text-[#1b9e63]"
                          : "text-xs font-semibold text-[#c67116]"
                      }
                    >
                      {statusLabel(invite)}
                    </p>
                  </div>
                );
              })
            ) : (
              <p className="rounded-2xl bg-[#f4f7ff] px-4 py-5 text-sm text-[#6a81ad]">
                Aucun parrainage pour le moment. Partagez votre lien pour
                commencer.
              </p>
            )}
          </div>
        </article>
      </div>

      <article className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[linear-gradient(120deg,#2446ab_0%,#3c58cc_100%)] px-6 py-5 text-white lg:flex-row lg:items-center">
        <div>
          <p className="text-3xl font-extrabold">
            Besoin d&apos;aide avec le parrainage ?
          </p>
          <p className="mt-1 text-sm text-white/80">
            Notre support est disponible 7j/7 pour repondre a vos questions.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#2148b0] hover:bg-[#edf3ff]"
        >
          Contacter le support
        </button>
      </article>
    </section>
  );
}
