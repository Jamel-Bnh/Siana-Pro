export const DEFAULT_AUTH_REDIRECT = "/";

export const AUTH_ROUTES = ["/login", "/inscription"] as const;
export const PROTECTED_ROUTES = ["/dashboard", "/settings", "/services", "/artisans", "/devenir-pro"] as const;

export function isRouteMatch(pathname: string, routes: readonly string[]): boolean {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
