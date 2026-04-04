/** Base URL of the Go API backend */
function normalizeApiBaseUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "http://127.0.0.1:5000";
  }

  return trimmed.replace(/\/+$/, "");
}

export const api = normalizeApiBaseUrl(
  process.env.NEXT_PUBLIC_API_URL ??
    process.env.API_URL ??
    "http://127.0.0.1:5000",
);
