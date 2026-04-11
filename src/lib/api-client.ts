import { api } from "./constants";

type Params = {
  token?: string | null;
  params?: Record<string, string | number | boolean | string[]>;
  body?: Record<string, unknown> | FormData;
};

type RequestParams = Params & {
  body?: Record<string, unknown> | FormData;
};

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

class APIClient {
  private static readonly REFRESH_ENDPOINT = "/api/auth/refresh";
  private static readonly READABLE_ACCESS_TOKEN_COOKIE = "access_token_readable";
  private static readonly REQUEST_TIMEOUT_MS = 12000;

  private static authHeader(token?: string | null): Record<string, string> {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private static isBrowser(): boolean {
    return typeof window !== "undefined";
  }

  private static getReadableAccessToken(): string | null {
    if (!this.isBrowser()) {
      return null;
    }

    const cookies = document.cookie ? document.cookie.split(";") : [];
    for (const cookie of cookies) {
      const [rawName, ...rawValue] = cookie.trim().split("=");
      if (rawName !== this.READABLE_ACCESS_TOKEN_COOKIE) {
        continue;
      }

      const value = rawValue.join("=");
      if (!value) {
        return null;
      }

      try {
        return decodeURIComponent(value);
      } catch {
        return value;
      }
    }

    return null;
  }

  private static withLatestBrowserAuth(options: RequestInit): RequestInit {
    const token = this.getReadableAccessToken();
    if (!token) {
      return options;
    }

    const headers = new Headers(options.headers ?? {});
    headers.set("Authorization", `Bearer ${token}`);

    return {
      ...options,
      headers,
    };
  }

  private static canAutoRefresh(
    url: string,
    status: number,
    hasRetried: boolean,
  ): boolean {
    if (status !== 401 || hasRetried || !this.isBrowser()) return false;

    // Never recurse if the refresh request itself fails.
    return url !== this.REFRESH_ENDPOINT;
  }

  private static async tryRefreshSession(): Promise<boolean> {
    try {
      const response = await fetch(this.REFRESH_ENDPOINT, {
        method: "POST",
        credentials: "include",
      });

      return response.ok;
    } catch {
      return false;
    }
  }

  private static async request<T = unknown>(
    url: string,
    options: RequestInit,
    hasRetried = false,
  ): Promise<ReturnData<T>> {
    let response: Response;
    const requestOptions = this.withLatestBrowserAuth(options);
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      this.REQUEST_TIMEOUT_MS,
    );

    const baseUrl = api;
    const normalizedPath = url.startsWith("/") ? url : `/${url}`;
    const fullUrl =
      baseUrl.endsWith("/api") && normalizedPath.startsWith("/api/")
        ? `${baseUrl}${normalizedPath.slice(4)}`
        : `${baseUrl}${normalizedPath}`;

    try {
      response = await fetch(fullUrl, {
        ...requestOptions,
        signal: controller.signal,
        credentials: "include",
      });
    } catch (error) {
      throw {
        apiClientError: true,
        status: 0,
        data: null,
        message:
          error instanceof Error && error.name === "AbortError"
            ? "Request timeout"
            : error instanceof Error
              ? error.message
              : "Network request failed",
      } satisfies ApiClientError;
    } finally {
      clearTimeout(timeoutId);
    }

    if (this.canAutoRefresh(url, response.status, hasRetried)) {
      const refreshed = await this.tryRefreshSession();

      if (refreshed) {
        return this.request<T>(url, options, true);
      }
    }

    if (!response.ok) {
      const errorResponse = await response.json().catch(() => null);
      throw {
        apiClientError: true,
        status: response.status,
        data: errorResponse,
        message:
          (errorResponse as Record<string, string> | null)?.message ||
          `Error! Status: ${response.status}`,
      } satisfies ApiClientError;
    }

    const data: T = await response.json();
    return { data, status: response.status };
  }

  private static buildQueryString(
    params: Record<string, string | number | boolean | string[]> | undefined,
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
    { token, params }: Params = {},
  ): Promise<ReturnData<T>> {
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;
    return this.request<T>(fullUrl, {
      method: "GET",
      headers: {
        ...this.authHeader(token),
      },
    });
  }

  static async post<T = unknown>(
    url: string,
    { body, token, params }: RequestParams,
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;

    const headers: Record<string, string> = {
      ...this.authHeader(token),
    };

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    return this.request<T>(fullUrl, {
      method: "POST",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async put<T = unknown>(
    url: string,
    { body, token, params }: RequestParams,
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;

    const headers: Record<string, string> = {
      ...this.authHeader(token),
    };

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    return this.request<T>(fullUrl, {
      method: "PUT",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async patch<T = unknown>(
    url: string,
    { body, token, params }: RequestParams,
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;

    const headers: Record<string, string> = {
      ...this.authHeader(token),
    };

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    return this.request<T>(fullUrl, {
      method: "PATCH",
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  static async delete<T = unknown>(
    url: string,
    { body, token, params }: Params = {},
  ): Promise<ReturnData<T>> {
    const isFormData = body instanceof FormData;
    const queryString = this.buildQueryString(params);
    const separator = url.includes("?") ? "&" : "?";
    const fullUrl = queryString ? url + separator + queryString : url;

    return this.request<T>(fullUrl, {
      method: "DELETE",
      headers: {
        ...this.authHeader(token),
      },
      body: isFormData ? body : JSON.stringify(body),
    });
  }
}

export const apiClient = APIClient;
