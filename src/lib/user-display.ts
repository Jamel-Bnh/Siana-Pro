import { api } from "@/lib/constants";
import type { SessionUser } from "@/types/auth";

type UserLike = Partial<SessionUser> | null | undefined;

function pickFirst(...values: Array<string | null | undefined>) {
  return values
    .find((value) => typeof value === "string" && value.trim())
    ?.trim();
}

function getEmailLocalPart(email?: string) {
  return email?.split("@")[0]?.trim();
}

function getUserFirstName(user: UserLike) {
  return pickFirst(user?.firstName, user?.first_name);
}

function getUserLastName(user: UserLike) {
  return pickFirst(user?.lastName, user?.last_name);
}

function getUserAvatarSeed(user: UserLike) {
  const seed =
    [
      getUserFirstName(user),
      getUserLastName(user),
      getUserDisplayName(user),
      user?.email,
    ]
      .filter(Boolean)
      .join(" ")
      .trim() || "Utilisateur";

  return encodeURIComponent(seed);
}

function toAbsoluteAvatarUrl(value: string) {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.startsWith("/")) {
    return `${api.replace(/\/$/, "")}${value}`;
  }

  return value;
}

export function getUserDisplayName(user: UserLike) {
  const joinedName = [getUserFirstName(user), getUserLastName(user)]
    .filter(Boolean)
    .join(" ")
    .trim();

  return (
    pickFirst(
      user?.fullName,
      user?.name,
      joinedName,
      user?.username,
      getEmailLocalPart(user?.email),
      user?.email,
    ) ?? "Mon compte"
  );
}

export function getUserSubtitle(user: UserLike) {
  const rawRole = pickFirst(
    user?.role,
    user?.userType,
    user?.type,
  )?.toLowerCase();

  if (
    !rawRole ||
    rawRole === "user" ||
    rawRole === "client" ||
    rawRole === "customer"
  ) {
    return "Client ";
  }

  if (rawRole === "artisan" || rawRole === "provider" || rawRole === "pro") {
    return "Artisan";
  }

  return (
    pickFirst(user?.role, user?.userType, user?.type) ?? "Client particulier"
  );
}

export function getUserAvatarFallbackUrl(user: UserLike) {
  return `https://api.dicebear.com/7.x/initials/webp?seed=${getUserAvatarSeed(user)}`;
}

export function getUserAvatarUrl(user: UserLike) {
  const avatar = pickFirst(user?.avatar, user?.image, user?.photo);

  if (!avatar) {
    return getUserAvatarFallbackUrl(user);
  }

  return toAbsoluteAvatarUrl(avatar);
}
