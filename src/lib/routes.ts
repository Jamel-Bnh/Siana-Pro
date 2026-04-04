export const DEFAULT_AUTH_REDIRECT = "/";

export const AUTH_ROUTES = ["/login", "/inscription"] as const;
export const PROTECTED_ROUTES = [
  "/dashboard",
  "/settings",
  "/devenir-pro",
  "/espace-client",
  "/espace-artisan",
  "/profile",
  "/favoris",
  "/reservations",
  "/messages",
] as const;

export function isRouteMatch(
  pathname: string,
  routes: readonly string[],
): boolean {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
