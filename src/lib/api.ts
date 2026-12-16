// Step 1.4: Secure API client with httpOnly cookies
// Tokens are now stored in httpOnly cookies, not localStorage

const API_BASE = ((typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE) || "").replace(/\/$/, "");

interface ApiRequestInit extends RequestInit {
  skipAuth?: boolean;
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
  const requestOrigin = new URL(requestUrl, window.location.origin).origin;
  const apiOrigin = API_BASE ? new URL(API_BASE, window.location.origin).origin : "";
  const isSameOrigin = requestOrigin === window.location.origin || requestOrigin === apiOrigin;

  const headers = new Headers(init?.headers);
  
  // Step 1.4: Use credentials: 'include' to send httpOnly cookies
  const fetchInit: RequestInit = {
    ...init,
    headers,
    credentials: isSameOrigin ? 'include' : 'same-origin',
  };

  const response = await fetch(requestInput, fetchInit);

  if (typeof window !== "undefined" && [401, 403, 429].includes(response.status) && !init?.skipAuth) {
    const messages: Record<number, string> = {
      401: "انتهت الجلسة أو أن تسجيل الدخول غير صالح.",
      403: "ليس لديك صلاحية لتنفيذ هذا الإجراء.",
      429: "تم تجاوز حد المحاولات المسموح به. يرجى المحاولة لاحقاً.",
    };
    window.dispatchEvent(new CustomEvent("app:api-error", {
      detail: { status: response.status, message: messages[response.status] },
    }));
  }

  // Step 1.4: Handle 401 - clear only non-sensitive client-side data
  // Cookies are cleared by the server
  if (response.status === 401 && !init?.skipAuth) {
    // Remove only UI state, not tokens (tokens are httpOnly)
    const userDataKey = 'med_user';
    if (localStorage.getItem(userDataKey)) {
      localStorage.removeItem(userDataKey);
    }
    // Let React handle the state change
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
