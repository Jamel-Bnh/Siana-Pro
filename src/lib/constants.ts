/** Base URL of the Go API backend */
export const api =
  process.env.NEXT_PUBLIC_API_URL ??
  process.env.API_URL ??
  "http://127.0.0.1:5000";
