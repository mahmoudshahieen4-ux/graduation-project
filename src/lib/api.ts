// T3.1: Secure API client - replaces window.fetch override
// Only adds Authorization to same-origin requests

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
  
  // T3.1: Only add Authorization to same-origin requests
  if (isSameOrigin && !init?.skipAuth) {
    const token = localStorage.getItem("med_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(input, { ...init, headers });

  // T3.1: Handle 401 - clear tokens but DON'T redirect
  // Let each component decide how to handle 401
  if (response.status === 401 && !init?.skipAuth) {
    const hadToken = localStorage.getItem("med_token");
    if (hadToken) {
      localStorage.removeItem("med_token");
      localStorage.removeItem("med_user");
      // Don't redirect - let React handle the state change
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
