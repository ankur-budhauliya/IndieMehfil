import { envConfig } from "@/config/env";
import type { ApiErrorPayload } from "@/types";

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: Record<string, string[]>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = "ApiClientError";
    this.status = payload.status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

export type TokenProvider = () => string | null;

let activeTokenProvider: TokenProvider = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem("indiemehfil_jwt_token");
  } catch {
    return null;
  }
};

export function registerTokenProvider(provider: TokenProvider): void {
  activeTokenProvider = provider;
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  requiresAuth?: boolean;
}

function buildUrl(
  path: string,
  query?: Record<string, string | number | boolean | undefined>
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${envConfig.apiBaseUrl}${normalizedPath}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "" && value !== "all") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

async function request<T>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), envConfig.apiTimeoutMs);

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const token = activeTokenProvider();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  } else if (options.requiresAuth) {
    clearTimeout(timeoutId);
    throw new ApiClientError({
      status: 401,
      code: "UNAUTHORIZED",
      message: "Authentication required for this endpoint.",
    });
  }

  try {
    const response = await fetch(buildUrl(path, options.query), {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.signal ?? controller.signal,
      cache: options.cache,
    });

    if (!response.ok) {
      let errorBody: Partial<ApiErrorPayload> = {};
      try {
        errorBody = (await response.json()) as Partial<ApiErrorPayload>;
      } catch {
        // Fallback when backend returns non-JSON error body
      }

      throw new ApiClientError({
        status: response.status,
        code: errorBody.code ?? `HTTP_${response.status}`,
        message:
          errorBody.message ??
          `Request failed with status ${response.status}`,
        details: errorBody.details,
      });
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiClientError({
        status: 408,
        code: "REQUEST_TIMEOUT",
        message: "The server took too long to respond.",
      });
    }

    throw new ApiClientError({
      status: 503,
      code: "NETWORK_ERROR",
      message: "Unable to connect to the IndieMehfil API.",
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export const httpClient = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>("DELETE", path, options),
};
