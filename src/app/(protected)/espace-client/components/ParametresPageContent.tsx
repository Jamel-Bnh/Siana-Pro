"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  Clock3,
  History,
  Shield,
  ShieldCheck,
} from "lucide-react";

import { useParametres } from "@/app/(protected)/espace-client/parametres/hooks/useParametres";

type NotificationKey = "reservation" | "messages" | "offers";
type NotificationChannel = "email" | "sms" | "push";

type NotificationState = Record<
  NotificationKey,
  Record<NotificationChannel, boolean>
>;

const DEFAULT_NOTIFICATION_STATE: NotificationState = {
  reservation: { email: true, sms: true, push: true },
  messages: { email: true, sms: false, push: true },
  offers: { email: false, sms: false, push: false },
};

const NOTIFICATION_ROWS: Array<{
  key: NotificationKey;
  label: string;
}> = [
  {
    key: "reservation",
    label: "Nouvelles reservations",
  },
  {
    key: "messages",
    label: "Messages clients",
  },
  {
    key: "offers",
    label: "Offres & Promos",
  },
];

const languageOptions = ["Francais (FR)", "English (EN)", "Arabic (AR)"];
const currencyOptions = ["Euro (EUR)", "TND (TND)", "USD (USD)"];
const timezoneOptions = [
  "(GMT+01:00) Paris, Bruxelles",
  "(GMT+01:00) Tunis",
  "(GMT+00:00) Londres",
];

export default function ParametresPageContent() {
  const {
    profile,
    loading,
    error,
    saving,
    markNotificationsAsRead,
    locationLabel,
    twoFactorEnabled,
    planName,
    latestConnectionLabel,
    notificationEvents,
    unreadCount,
  } = useParametres();

  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(twoFactorEnabled);
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATION_STATE);
  const [language, setLanguage] = useState(languageOptions[0]);
  const [currency, setCurrency] = useState(currencyOptions[0]);
  const [timezone, setTimezone] = useState(timezoneOptions[0]);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setIsTwoFactorEnabled(twoFactorEnabled);
  }, [twoFactorEnabled]);

  useEffect(() => {
    const next: NotificationState = {
      reservation: {
        email: notificationEvents.reservation > 0,
        sms: unreadCount > 0,
        push: notificationEvents.reservation > 0 || unreadCount > 0,
      },
      messages: {
        email: notificationEvents.messages > 0,
        sms: false,
        push: notificationEvents.messages > 0,
      },
      offers: {
        email: notificationEvents.offers > 0,
        sms: false,
        push: notificationEvents.offers > 0,
      },
    };

    setNotifications((prev) => {
      const unchanged =
        prev.reservation.email === next.reservation.email &&
        prev.reservation.sms === next.reservation.sms &&
        prev.reservation.push === next.reservation.push &&
        prev.messages.email === next.messages.email &&
        prev.messages.sms === next.messages.sms &&
        prev.messages.push === next.messages.push &&
        prev.offers.email === next.offers.email &&
        prev.offers.sms === next.offers.sms &&
        prev.offers.push === next.offers.push;

      return unchanged ? prev : next;
    });
  }, [
    notificationEvents.reservation,
    notificationEvents.messages,
    notificationEvents.offers,
    unreadCount,
  ]);

  function toggleNotification(
    key: NotificationKey,
    channel: NotificationChannel,
  ) {
    setNotifications((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [channel]: !prev[key][channel],
      },
    }));
  }

  async function saveSettings() {
    setSaveError(null);
    try {
      await markNotificationsAsRead();
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    } catch {
      setSaveError("Impossible de synchroniser les reglages avec l'API.");
    }
  }

  function getRowSubtitle(key: NotificationKey): string {
    if (key === "reservation") {
      return `${notificationEvents.reservation} evenements reservation depuis l'API`;
    }
    if (key === "messages") {
      return `${notificationEvents.messages} evenements messages depuis l'API`;
    }
    return `${notificationEvents.offers} evenements promo depuis l'API`;
  }

  return (
    <section className="min-h-[72vh] overflow-hidden rounded-2xl bg-[#eef3fb] px-5 py-6 lg:px-7">
      <div className="mb-5">
        <h1 className="text-[46px] font-extrabold leading-[1.02] text-[#1f3d7a]">
          Parametres du compte
        </h1>
        <p className="mt-1 text-[14px] text-[#5f739b]">
          Gerez votre securite, vos preferences de notification et vos
          parametres linguistiques.
        </p>
      </div>

      {saved ? (
        <div className="mb-5 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3 text-sm font-medium text-[#1d4ed8]">
          Parametres enregistres avec succes.
        </div>
      ) : null}

      {error ? (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      ) : null}

      {saveError ? (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {saveError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <article className="min-h-73 rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <div className="mb-3 flex items-start gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef3ff] text-[#2f5ec6]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[32px] font-bold leading-tight text-[#101828]">
                  Securite du compte
                </h2>
                <p className="text-[13px] text-[#5f739b]">
                  Protégez l&apos;accès à votre espace Siana Pro.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#f3f6fb] px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[28px] font-semibold leading-none text-[#1f2a44]">Mot de passe</p>
                  <p className="text-xs text-[#6e82ab]">
                    {loading
                      ? "Chargement..."
                      : `Compte ${profile?.username || "client"} synchronise`}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex h-9 items-center rounded-lg border border-[#cad8f0] bg-white px-4 text-[13px] font-semibold text-[#1f4fbf] transition-colors hover:bg-[#f7faff]"
                >
                  Modifier
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-[#e6ebf5] px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[27px] font-semibold leading-none text-[#1f2a44]">
                    Authentification a deux facteurs (2FA)
                  </p>
                  <p className="mt-1 max-w-150 text-xs leading-relaxed text-[#6e82ab]">
                    Ajoutez une couche de securite supplementaire a votre compte
                    en exigeant un code de verification.
                  </p>
                </div>

                <button
                  type="button"
                  disabled
                  aria-label="Basculer 2FA"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-not-allowed items-center rounded-full transition-colors ${
                    isTwoFactorEnabled ? "bg-[#f97316]" : "bg-[#c8d1e2]"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      isTwoFactorEnabled ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#e7edf8] px-3 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9ab0d4]">
                  Sessions actives
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 text-[#9ab0d4]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#2c3f63]">
                      {loading
                        ? "Session web"
                        : `${profile?.username || "Compte"} - ${locationLabel}`}
                    </p>
                    <p className="text-[11px] text-[#22a06b]">Session actuelle</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#e7edf8] px-3 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9ab0d4]">
                  Historique
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <History className="mt-0.5 h-4 w-4 text-[#9ab0d4]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#2c3f63]">
                      Derniere connexion
                    </p>
                    <p className="text-[11px] text-[#7f93bc]">{latestConnectionLabel}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="min-h-64.5 rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <div className="mb-3 flex items-start gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff2e8] text-[#ff6b00]">
                <Bell className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[31px] font-bold leading-tight text-[#101828]">
                  Preferences de notification
                </h2>
                <p className="text-[13px] text-[#5f739b]">
                  Choisissez comment vous souhaitez etre informe.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#e8edf7]">
              <div className="grid grid-cols-[2.1fr_repeat(3,minmax(0,1fr))] gap-1 bg-[#f7faff] px-4 py-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
                  Type de notification
                </p>
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
                  Email
                </p>
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
                  SMS
                </p>
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
                  Push
                </p>
              </div>

              {NOTIFICATION_ROWS.map((row) => (
                <div
                  key={row.key}
                  className="grid grid-cols-[2.1fr_repeat(3,minmax(0,1fr))] items-center gap-1 border-t border-[#edf2fb] px-4 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#2b3f62]">{row.label}</p>
                    <p className="text-[11px] text-[#8aa0c5]">{getRowSubtitle(row.key)}</p>
                  </div>

                  {(["email", "sms", "push"] as const).map((channel) => (
                    <label
                      key={`${row.key}-${channel}`}
                      className="flex items-center justify-center"
                    >
                      <input
                        type="checkbox"
                        checked={notifications[row.key][channel]}
                        onChange={() => toggleNotification(row.key, channel)}
                        className="h-3.5 w-3.5 rounded border-[#c5d3eb] text-[#1c5fd4] focus:ring-[#1c5fd4]"
                      />
                    </label>
                  ))}
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="space-y-4">
          <article className="min-h-71.5 rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <h2 className="text-[32px] font-bold leading-tight text-[#101828]">
              Regional & Affichage
            </h2>

            <div className="mt-3 space-y-3">
              <div>
                <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
                  Langue de l&apos;interface
                </p>
                <label className="relative block">
                  <select
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                    className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] outline-none"
                  >
                    {languageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
                </label>
              </div>

              <div>
                <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
                  Devise preferee
                </p>
                <label className="relative block">
                  <select
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                    className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] outline-none"
                  >
                    {currencyOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
                </label>
              </div>

              <div>
                <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
                  Fuseau horaire
                </p>
                <label className="relative block">
                  <select
                    value={timezone}
                    onChange={(event) => setTimezone(event.target.value)}
                    className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] outline-none"
                  >
                    {timezoneOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={saveSettings}
              disabled={saving}
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#1c5fd4] text-[15px] font-semibold text-white transition-colors hover:bg-[#184fb2] disabled:cursor-wait disabled:opacity-70"
            >
              {saving ? "Synchronisation..." : "Enregistrer les reglages"}
            </button>
          </article>

          <article className="min-h-41.25 rounded-xl bg-[#21409a] p-4 text-white shadow-[0_8px_24px_rgba(33,64,154,0.25)]">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a8bffc]">
              Abonnement
            </p>
            <h3 className="mt-1.5 text-[37px] font-bold leading-tight">{planName}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#d9e4ff]">
              Profitez de toutes les fonctionnalites avancees de gestion de la
              clientele.
            </p>
            <p className="mt-2 text-sm font-medium text-[#eaf0ff]">
              {profile?.status
                ? `Statut compte: ${profile.status}`
                : "Statut compte: actif"}
            </p>

            <button
              type="button"
              className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#ff6b00] text-[15px] font-semibold text-white transition-colors hover:bg-[#e55f00]"
            >
              Gerer mon offre
            </button>
          </article>

          <article className="min-h-29 rounded-xl border border-dashed border-[#f7b4ad] bg-[#fff8f8] p-4">
            <p className="text-[22px] font-semibold leading-none text-[#e3483f]">Zone de danger</p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#e66f68]">
              Une fois votre compte supprimé, il n&apos;y a pas de retour en arrière.
              Soyez certain de votre choix.
            </p>
            <button
              type="button"
              className="mt-3 text-sm font-semibold text-[#e3483f] transition-colors hover:text-[#c12f26]"
            >
              Supprimer mon compte definitivement
            </button>
          </article>
        </aside>
      </div>

      <div className="mt-6 hidden items-center justify-center gap-2 text-xs text-[#8aa3cf] xl:flex">
        <Shield className="h-3.5 w-3.5" />
        <span>Parametres proteges et synchronises avec votre session.</span>
      </div>
    </section>
  );
}
