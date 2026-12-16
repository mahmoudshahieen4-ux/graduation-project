import assert from "node:assert/strict";
import { test } from "node:test";
import { apiClient } from "../src/lib/api.ts";

type FetchMock = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

function installBrowserGlobals(fetchMock: FetchMock) {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const previousFetch = Object.getOwnPropertyDescriptor(globalThis, "fetch");
  const storedValues = new Map<string, string>([["med_user", "cached-user"]]);
  const events: CustomEvent[] = [];

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: { origin: "http://localhost" },
      dispatchEvent(event: CustomEvent) {
        events.push(event);
        return true;
      },
    },
  });
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => storedValues.get(key) ?? null,
      removeItem: (key: string) => storedValues.delete(key),
      setItem: (key: string, value: string) => storedValues.set(key, value),
    },
  });
  Object.defineProperty(globalThis, "fetch", {
    configurable: true,
    value: fetchMock,
  });

  return {
    events,
    storedValues,
    restore() {
      restoreGlobal("window", previousWindow);
      restoreGlobal("localStorage", previousStorage);
      restoreGlobal("fetch", previousFetch);
    },
  };
}

function restoreGlobal(name: string, descriptor: PropertyDescriptor | undefined): void {
  if (descriptor) {
    Object.defineProperty(globalThis, name, descriptor);
  } else {
    Reflect.deleteProperty(globalThis, name);
  }
}

function pathOf(input: RequestInfo | URL): string {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  return new URL(url, "http://localhost").pathname;
}

test("401 refreshes once and retries an eligible API request", async () => {
  let protectedRequests = 0;
  let refreshRequests = 0;
  const browser = installBrowserGlobals(async (input) => {
    if (pathOf(input) === "/api/auth/refresh") {
      refreshRequests++;
      return new Response(null, { status: 200 });
    }

    protectedRequests++;
    return new Response(null, { status: protectedRequests === 1 ? 401 : 200 });
  });

  try {
    const response = await apiClient("/api/auth/me");

    assert.equal(response.status, 200);
    assert.equal(protectedRequests, 2);
    assert.equal(refreshRequests, 1);
    assert.equal(browser.events.length, 0);
    assert.equal(browser.storedValues.get("med_user"), "cached-user");
  } finally {
    browser.restore();
  }
});

test("retries requests with a reusable FormData body", async () => {
  const formData = new FormData();
  formData.append("image", new Blob(["scan-data"]), "scan.png");
  let protectedRequests = 0;
  const receivedBodies: BodyInit[] = [];
  const browser = installBrowserGlobals(async (input, init) => {
    if (pathOf(input) === "/api/auth/refresh") {
      return new Response(null, { status: 200 });
    }

    protectedRequests++;
    if (init?.body) receivedBodies.push(init.body);
    return new Response(null, { status: protectedRequests === 1 ? 401 : 200 });
  });

  try {
    const response = await apiClient("/api/scan", {
      method: "POST",
      body: formData,
    });

    assert.equal(response.status, 200);
    assert.equal(protectedRequests, 2);
    assert.deepEqual(receivedBodies, [formData, formData]);
  } finally {
    browser.restore();
  }
});

test("does not retry a request with a non-replayable body after refreshing", async () => {
  const streamBody = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new Uint8Array([1]));
      controller.close();
    },
  });
  let protectedRequests = 0;
  let refreshRequests = 0;
  const browser = installBrowserGlobals(async (input) => {
    if (pathOf(input) === "/api/auth/refresh") {
      refreshRequests++;
      return new Response(null, { status: 200 });
    }

    protectedRequests++;
    return new Response(null, { status: 401 });
  });

  try {
    const response = await apiClient("/api/stream", {
      method: "POST",
      body: streamBody,
    });

    assert.equal(response.status, 401);
    assert.equal(protectedRequests, 1);
    assert.equal(refreshRequests, 1);
    assert.equal(browser.events.length, 0);
    assert.equal(browser.storedValues.get("med_user"), "cached-user");

    const requestWithStreamBody = new Request("http://localhost/api/request", {
      method: "POST",
      body: "payload",
    });
    const requestResponse = await apiClient(requestWithStreamBody);

    assert.equal(requestResponse.status, 401);
    assert.equal(protectedRequests, 2);
    assert.equal(refreshRequests, 2);
  } finally {
    browser.restore();
  }
});

test("parallel 401 responses share one in-flight refresh request", async () => {
  let refreshRequests = 0;
  const attempts = new Map<string, number>();
  let finishRefresh!: () => void;
  const refreshGate = new Promise<void>((resolve) => {
    finishRefresh = resolve;
  });
  const browser = installBrowserGlobals(async (input) => {
    const path = pathOf(input);
    if (path === "/api/auth/refresh") {
      refreshRequests++;
      await refreshGate;
      return new Response(null, { status: 200 });
    }

    const attempt = (attempts.get(path) || 0) + 1;
    attempts.set(path, attempt);
    return new Response(null, { status: attempt === 1 ? 401 : 200 });
  });

  try {
    const requests = Array.from(
      { length: 5 },
      (_, index) => apiClient(`/api/resource/${index}`),
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(refreshRequests, 1);

    finishRefresh();
    const responses = await Promise.all(requests);
    assert.deepEqual(responses.map((response) => response.status), [200, 200, 200, 200, 200]);
    assert.equal(refreshRequests, 1);
  } finally {
    finishRefresh();
    browser.restore();
  }
});

test("failed refresh dispatches an API error without retrying or logging out", async () => {
  const requestedPaths: string[] = [];
  const browser = installBrowserGlobals(async (input) => {
    const path = pathOf(input);
    requestedPaths.push(path);
    return new Response(null, { status: 401 });
  });

  try {
    const response = await apiClient("/api/private");

    assert.equal(response.status, 401);
    assert.deepEqual(requestedPaths, ["/api/private", "/api/auth/refresh"]);
    assert.equal(browser.storedValues.has("med_user"), false);
    assert.equal(browser.events.length, 1);
    assert.equal(browser.events[0].detail.status, 401);
    assert.equal(requestedPaths.includes("/api/auth/logout"), false);
  } finally {
    browser.restore();
  }
});

test("does not refresh excluded auth endpoints or requests marked skipAuth", async () => {
  const requestedPaths: string[] = [];
  const browser = installBrowserGlobals(async (input) => {
    requestedPaths.push(pathOf(input));
    return new Response(null, { status: 401 });
  });

  try {
    const excludedEndpoints = [
      "/api/auth/login",
      "/api/auth/register",
      "/api/auth/refresh",
      "/api/auth/logout",
      "/api/auth/demo",
    ];
    for (const endpoint of excludedEndpoints) {
      await apiClient(endpoint);
    }

    const eventCount = browser.events.length;
    await apiClient("/api/private", { skipAuth: true });

    assert.deepEqual(requestedPaths, [...excludedEndpoints, "/api/private"]);
    assert.equal(browser.events.length, eventCount);
  } finally {
    browser.restore();
  }
});
