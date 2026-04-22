import type { SessionUser } from "@/types/auth";

export type AccountMode = "client" | "artisan";

export function roleNameFromUser(user: SessionUser | null) {
  if (!user) {
    return "";
  }

  if (typeof user.role === "string") {
    return user.role.trim().toLowerCase();
  }

  if (user.role && typeof user.role === "object" && user.role.name) {
    return user.role.name.trim().toLowerCase();
  }

  const fallback = user.userType ?? user.type ?? "";
  return fallback.trim().toLowerCase();
}

export function isPartnerUser(user: SessionUser | null) {
  const role = roleNameFromUser(user);

  return (
    role === "partner" ||
    role === "artisan" ||
    role === "provider" ||
    role === "pro"
  );
}

export function getDefaultAccountMode(user: SessionUser | null): AccountMode {
  return isPartnerUser(user) ? "artisan" : "client";
}

export function getAccountModeStorageKey(userId: string | number) {
  return `siana-account-mode:${String(userId)}`;
}
