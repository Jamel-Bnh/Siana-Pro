import { api } from "./constants";

type Params = {
  token?: string | null;
  params?: Record<string, string | number | boolean | string[]>;
  body?: Record<string, unknown> | FormData;
};

type RequestParams = Params;

type ReturnData<T = unknown> = {
  data: T;
  status: number;
};

export interface ApiClientError {
  apiClientError: true;
  status: number;
  data: unknown;
  message: string;
}

// ── Read the access_token cookie (non-HttpOnly copy set by login action) ──────
// The Go backend sets an HttpOnly cookie — JS can't read that.
// Our Next.js login action sets a SECOND readable cookie "access_token_readable"
// so the browser can attach it as a Bearer header for direct API calls.
function getStoredAccessToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)access_token_readable=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

class APIClient {
  private static authHeader(token?: string | null): Record<string, string> {
    // Prefer explicitly passed token, then fall back to stored cookie
    const t = token ?? getStoredAccessToken();
    return t ? { Authorization: `Bearer ${t}` } : {};
  }

  private static async request<T = unknown>(
    url: string,
    options: RequestInit
  ): Promise<ReturnData<T>> {
    let response: Response;

    try {
      response = await fetch(api + url, {
        ...options,
        credentials: "include",
      });
    } catch (error) {
      throw {
        apiClientError: true,
        status: 0,
        data: null,
        message:
          error instanceof Error ? error.message : "Network request failed",
      } satisfies ApiClientError;
    }

    const text = await response.text();
    let data: unknown = null;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      console.error("Non-JSON response:", text);
      throw {
        apiClientError: true,
        status: response.status,
        data: text,
        message: "Server did not return JSON",
      } satisfies ApiClientError;
    }

    if (!response.ok) {
      const errorData =
        data && typeof data === "object" && "message" in data
          ? (data as { message?: string })
          : null;

      throw {
        apiClientError: true,
        status: response.status,
        data,
        message: errorData?.message || `Error! Status: ${response.status}`,
      } satisfies ApiClientError;
    }

    return { data: data as T, status: response.status };
  }

  private static buildQueryString(
    params?: Record<string, string | number | boolean | string[]>
  ): string {
    if (!params || !Object.keys(params).length) return "";
    const query = new URLSearchParams();
    Object.entries(params)
      .filter(([, value]) => value !== null && value !== undefined)
      .forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((item) => query.append(key, item.toString()));
        } else {
          query.append(key, value.toString());
        }
      });
    return query.toString();
  }

  static async get<T = unknown>(
    url: string,
    { token, params }: Params = {}
  ): Promise<ReturnData<T>> {
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    return this.request<T>(fullUrl, {
      method: "GET",
      headers: { ...this.authHeader(token) },
    });
  }

  static async post<T = unknown>(
    url: string,
    { body, token, params }: RequestParams
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    const headers: Record<string, string> = { ...this.authHeader(token) };
    if (!isFormData) headers["Content-Type"] = "application/json";
    return this.request<T>(fullUrl, {
      method: "POST",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async put<T = unknown>(
    url: string,
    { body, token, params }: RequestParams
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    const headers: Record<string, string> = { ...this.authHeader(token) };
    if (!isFormData) headers["Content-Type"] = "application/json";
    return this.request<T>(fullUrl, {
      method: "PUT",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async patch<T = unknown>(
    url: string,
    { body, token, params }: RequestParams
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    const headers: Record<string, string> = { ...this.authHeader(token) };
    if (!isFormData) headers["Content-Type"] = "application/json";
    return this.request<T>(fullUrl, {
      method: "PATCH",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async delete<T = unknown>(
    url: string,
    { body, token, params }: Params = {}
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    return this.request<T>(fullUrl, {
      method: "DELETE",
      headers: { ...this.authHeader(token) },
      body: isFormData ? body : JSON.stringify(body),
    });
  }
}

export const apiClient = APIClient;