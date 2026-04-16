import type { NotificationState, SelectOption } from "./types";

export const DEFAULT_NOTIFICATION_STATE: NotificationState = {
  reservation: { email: true, sms: true, push: true },
  messages: { email: true, sms: false, push: true },
  offers: { email: false, sms: false, push: false },
};

export const NOTIFICATION_ROWS: Array<{
  key: keyof NotificationState;
  label: string;
  subtitle: string;
}> = [
  {
    key: "reservation",
    label: "Nouvelles reservations",
    subtitle: "Alertes lors d'une nouvelle demande",
  },
  {
    key: "messages",
    label: "Messages clients",
    subtitle: "Notifications de nouveaux messages",
  },
  {
    key: "offers",
    label: "Offres & Promos",
    subtitle: "Nouveautes et reductions Siana",
  },
];

export const LANGUAGE_OPTIONS: SelectOption[] = [
  { label: "Francais (FR)", value: "fr-FR" },
  { label: "English (EN)", value: "en-US" },
  { label: "Arabic (AR)", value: "ar-TN" },
];

export const CURRENCY_OPTIONS: SelectOption[] = [
  { label: "Euro (EUR)", value: "EUR" },
  { label: "TND (TND)", value: "TND" },
  { label: "USD (USD)", value: "USD" },
];

export const TIMEZONE_OPTIONS: SelectOption[] = [
  { label: "(GMT+01:00) Paris, Bruxelles", value: "Europe/Paris" },
  { label: "(GMT+01:00) Tunis", value: "Africa/Tunis" },
  { label: "(GMT+00:00) Londres", value: "Europe/London" },
];

export const DEFAULT_CURRENCY = CURRENCY_OPTIONS[0].value;
export const DEFAULT_TIMEZONE = TIMEZONE_OPTIONS[0].value;
export const DEFAULT_LANGUAGE = LANGUAGE_OPTIONS[0].value;
