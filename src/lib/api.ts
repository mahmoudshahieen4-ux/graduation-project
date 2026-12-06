// Step 1.4: Secure API client with httpOnly cookies
// Tokens are now stored in httpOnly cookies, not localStorage

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE) || "";

interface ApiRequestInit extends RequestInit {
  skipAuth?: boolean;
}

export async function apiClient(
  input: RequestInfo | URL,
  init?: ApiRequestInit
): Promise<Response> {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const isRelative = url.startsWith("/");
  const isSameOrigin = isRelative || url.startsWith(window.location.origin) || url.startsWith(API_BASE);

  const headers = new Headers(init?.headers);
  
  // Step 1.4: Use credentials: 'include' to send httpOnly cookies
  const fetchInit: RequestInit = {
    ...init,
    headers,
    credentials: isSameOrigin ? 'include' : 'same-origin',
  };

  const response = await fetch(input, fetchInit);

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
