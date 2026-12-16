// Step 1.4: Secure API client with httpOnly cookies
// Tokens are stored in httpOnly cookies, not localStorage.

const API_BASE = ((typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE) || "").replace(/\/$/, "");
const AUTH_ENDPOINTS = new Set([
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/refresh",
  "/api/auth/logout",
  "/api/auth/demo",
]);

interface ApiRequestInit extends RequestInit {
  skipAuth?: boolean;
}

let refreshInFlight: Promise<boolean> | null = null;

function requestCredentials(url: string): RequestCredentials {
  const requestOrigin = new URL(url, window.location.origin).origin;
  const apiOrigin = API_BASE ? new URL(API_BASE, window.location.origin).origin : "";
  return requestOrigin === window.location.origin || requestOrigin === apiOrigin
    ? "include"
    : "same-origin";
}

function apiUrl(path: string): string {
  return API_BASE ? new URL(path, API_BASE).toString() : path;
}

function isAuthEndpoint(url: string): boolean {
  const pathname = new URL(url, window.location.origin).pathname.replace(/\/+$/, "");
  return AUTH_ENDPOINTS.has(pathname);
}

function isReplayableBody(body: BodyInit | null | undefined): boolean {
  return body === undefined ||
    typeof body === "string" ||
    (typeof FormData !== "undefined" && body instanceof FormData);
}

function isReplayableRequest(
  input: RequestInfo | URL,
  body: BodyInit | null | undefined,
): boolean {
  if (body !== undefined) return isReplayableBody(body);
  return !(typeof Request !== "undefined" && input instanceof Request && input.body !== null);
}

export function refreshSession(): Promise<boolean> {
  if (refreshInFlight) return refreshInFlight;

  const request = fetch(apiUrl("/api/auth/refresh"), {
    method: "POST",
    credentials: requestCredentials(apiUrl("/api/auth/refresh")),
  })
    .then((response) => response.ok)
    .catch(() => false);

  refreshInFlight = request.finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

export function reportSessionExpired(): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem("med_user");
  window.dispatchEvent(new CustomEvent("app:api-error", {
    detail: {
      status: 401,
      message: "انتهت الجلسة أو أن تسجيل الدخول غير صالح.",
    },
  }));
}

export async function apiClient(
  input: RequestInfo | URL,
  init?: ApiRequestInit
): Promise<Response> {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const isRelative = url.startsWith("/");
  const requestInput = isRelative && API_BASE ? new URL(url, API_BASE).toString() : input;
  const requestUrl = typeof requestInput === "string"
    ? requestInput
    : requestInput instanceof URL
      ? requestInput.href
      : requestInput.url;

  const headers = new Headers(init?.headers);
  const fetchInit: RequestInit = {
    ...init,
    headers,
    credentials: requestCredentials(requestUrl),
  };

  let response = await fetch(requestInput, fetchInit);
  let refreshedWithoutRetry = false;

  if (
    response.status === 401 &&
    !init?.skipAuth &&
    !isAuthEndpoint(requestUrl)
  ) {
    const refreshed = await refreshSession();
    if (refreshed && isReplayableRequest(input, init?.body)) {
      response = await fetch(requestInput, fetchInit);
    } else if (refreshed) {
      refreshedWithoutRetry = true;
    }
  }

  if (typeof window !== "undefined" && !init?.skipAuth) {
    if (response.status === 401) {
      if (!refreshedWithoutRetry) reportSessionExpired();
    } else if (response.status === 403 || response.status === 429) {
      const messages: Record<number, string> = {
        403: "ليس لديك صلاحية لتنفيذ هذا الإجراء.",
        429: "تم تجاوز حد المحاولات المسموح به. يرجى المحاولة لاحقاً.",
      };
      window.dispatchEvent(new CustomEvent("app:api-error", {
        detail: { status: response.status, message: messages[response.status] },
      }));
    }
  }

  return response;
}

// Convenience methods
export const api = {
  get: (url: string, init?: ApiRequestInit) =>
    apiClient(url, { ...init, method: "GET" }),

  post: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "POST",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),

  put: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "PUT",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),

  patch: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),

  delete: (url: string, init?: ApiRequestInit) =>
    apiClient(url, { ...init, method: "DELETE" }),
};
