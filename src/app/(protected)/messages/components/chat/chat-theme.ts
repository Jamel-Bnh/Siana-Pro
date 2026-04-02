import type { SessionUser } from "@/types/auth";

type UserLike = Partial<SessionUser> | null | undefined;

export type ChatTheme = {
  accent: string;
  accentStrong: string;
  accentSoftBg: string;
  accentSoftBgHover: string;
  accentSoftBorder: string;
  accentSoftText: string;
  accentMuted: string;
  accentGlow: string;
  accentGlowStrong: string;
  skeletonBase: string;
  skeletonHighlight: string;
};

const ARTISAN_THEME: ChatTheme = {
  accent: "#f06838",
  accentStrong: "#dc5a2f",
  accentSoftBg: "#fff3ec",
  accentSoftBgHover: "#ffe9de",
  accentSoftBorder: "#f5c3af",
  accentSoftText: "#b66341",
  accentMuted: "#9e755f",
  accentGlow: "rgba(240, 104, 56, 0.45)",
  accentGlowStrong: "rgba(240, 104, 56, 0.8)",
  skeletonBase: "rgba(240, 104, 56, 0.14)",
  skeletonHighlight: "rgba(240, 104, 56, 0.22)",
};

const USER_THEME: ChatTheme = {
  accent: "#1c5fd4",
  accentStrong: "#184fb2",
  accentSoftBg: "#edf3ff",
  accentSoftBgHover: "#e1ebff",
  accentSoftBorder: "#bdd1ff",
  accentSoftText: "#3b63a7",
  accentMuted: "#61779f",
  accentGlow: "rgba(28, 95, 212, 0.42)",
  accentGlowStrong: "rgba(28, 95, 212, 0.76)",
  skeletonBase: "rgba(28, 95, 212, 0.14)",
  skeletonHighlight: "rgba(28, 95, 212, 0.22)",
};
function normalizeRole(user: UserLike) {
  const raw = user?.role ?? user?.type ?? user?.userType ?? "";
  return String(raw).trim().toLowerCase();
}

function isArtisanRole(role: string) {
  return (
    role === "artisan" ||
    role === "partner" ||
    role === "provider" ||
    role === "pro"
  );
}

export function resolveChatTheme(user: UserLike) {
  const role = normalizeRole(user);
  return isArtisanRole(role) ? ARTISAN_THEME : USER_THEME;
}

export function resolveClientChatTheme() {
  return USER_THEME;
}
