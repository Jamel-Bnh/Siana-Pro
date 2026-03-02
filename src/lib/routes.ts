export const DEFAULT_AUTH_REDIRECT = "/dashboard";

export const AUTH_ROUTES = ["/login", "/inscription"] as const;
export const PROTECTED_ROUTES = ["/dashboard", "/settings"] as const;

export function isRouteMatch(pathname: string, routes: readonly string[]): boolean {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
