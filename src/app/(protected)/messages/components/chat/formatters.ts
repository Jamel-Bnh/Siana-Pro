import type {
  ChatConversationSummary,
  ChatPresence,
} from "@/types/chat";

export function formatConversationTime(timestamp: number) {
  if (!timestamp) {
    return "";
  }

  const date = new Date(timestamp * 1000);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return new Intl.DateTimeFormat("fr-TN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return "Hier";
  }

  const msPerDay = 24 * 60 * 60 * 1000;
  const daysDiff = Math.floor(
    (new Date(today.toDateString()).getTime() -
      new Date(date.toDateString()).getTime()) /
      msPerDay,
  );

  if (daysDiff < 7) {
    return new Intl.DateTimeFormat("fr-TN", {
      weekday: "short",
    }).format(date);
  }

  return new Intl.DateTimeFormat("fr-TN", {
    day: "2-digit",
    month: "short",
  }).format(date);
}

export function formatMessageTime(timestamp: number) {
  if (!timestamp) {
    return "";
  }

  return new Intl.DateTimeFormat("fr-TN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp * 1000));
}

export function formatDayLabel(timestamp: number) {
  const date = new Date(timestamp * 1000);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const shortDate = new Intl.DateTimeFormat("fr-TN", {
    day: "numeric",
    month: "short",
  }).format(date);

  if (date.toDateString() === today.toDateString()) {
    return `Aujourd'hui, ${shortDate}`;
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return `Hier, ${shortDate}`;
  }

  return new Intl.DateTimeFormat("fr-TN", {
    day: "numeric",
    month: "long",
  }).format(date);
}

export function formatPresenceLabel(presence?: ChatPresence | null) {
  if (!presence) {
    return "Hors ligne";
  }

  if (presence.is_online) {
    return "En ligne";
  }

  if (!presence.last_seen_at) {
    return "Hors ligne";
  }

  const seconds = Math.max(
    0,
    Math.floor(Date.now() / 1000) - Number(presence.last_seen_at),
  );

  if (seconds < 60) {
    return "Vu à l'instant";
  }

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `Vu il y a ${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `Vu il y a ${hours} h`;
  }

  const days = Math.floor(hours / 24);
  return `Vu il y a ${days} j`;
}

export function getConversationContext(
  conversation: ChatConversationSummary,
) {
  return (
    conversation.service_context.category?.name ||
    conversation.service_context.context_label ||
    "Discussion"
  );
}
