import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

async function waitForServer(baseUrl: string, child: ChildProcess): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Test server exited with code ${child.exitCode}.`);
    }
    try {
      const response = await fetch(`${baseUrl}/api/config`);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error("Test server did not become ready.");
}

test("HTTP security headers and rate limiting", async (t) => {
  const port = 51234;
  const baseUrl = `http://127.0.0.1:${port}`;
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "medical-security-"));
  const child = spawn(process.execPath, ["--import", "tsx", "server.ts"], {
    cwd: path.resolve(process.cwd()),
    env: {
      ...process.env,
      NODE_ENV: "development",
      PORT: String(port),
      DATA_DIR: dataDir,
      DISABLE_MONGODB: "true",
      MONGODB_URI: "",
      ENABLE_DEMO: "true",
      GEMINI_API_KEY: "",
      JWT_SECRET: "test-only-secret-with-at-least-32-characters",
      ALLOWED_ORIGINS: "http://localhost:5173,https://demo.example.test",
      STORAGE_DRIVER: "s3",
      S3_BUCKET_NAME: "security-test-bucket",
      S3_REGION: "auto",
      S3_ENDPOINT: "https://objects.example.test:9443",
      S3_ACCESS_KEY_ID: "test-access-key",
      S3_SECRET_ACCESS_KEY: "test-secret-key",
    },
    stdio: "ignore",
  });

  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill();
      await Promise.race([
        exited,
        new Promise((resolve) => setTimeout(resolve, 5_000)),
      ]);
    }
    await rm(dataDir, { recursive: true, force: true });
  });

  await waitForServer(baseUrl, child);

  const configResponse = await fetch(`${baseUrl}/api/config`);
  assert.equal(configResponse.status, 200);
  assert.equal(configResponse.headers.get("x-content-type-options"), "nosniff");
  assert.equal(configResponse.headers.get("x-frame-options"), "DENY");
  assert.equal(configResponse.headers.get("x-xss-protection"), "0");

  const csp = configResponse.headers.get("content-security-policy");
  assert.ok(csp);
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /frame-src 'none'/);
  assert.match(csp, /img-src[^;]*https:\/\/objects\.example\.test:9443/);
  assert.match(csp, /media-src[^;]*https:\/\/objects\.example\.test:9443/);
  assert.match(csp, /connect-src 'self' ws:\/\/localhost:5173 wss:\/\/demo\.example\.test/);
  assert.doesNotMatch(csp, /unsplash/);

  const corsResponse = await fetch(`${baseUrl}/api/config`, {
    headers: { Origin: "http://localhost:5173" },
  });
  assert.equal(corsResponse.status, 200);
  assert.equal(
    corsResponse.headers.get("access-control-allow-origin"),
    "http://localhost:5173",
  );
  assert.equal(
    corsResponse.headers.get("access-control-allow-credentials"),
    "true",
  );

  const loopbackCorsResponse = await fetch(`${baseUrl}/api/config`, {
    headers: { Origin: "http://127.0.0.1:5173" },
  });
  assert.equal(loopbackCorsResponse.status, 200);
  assert.equal(
    loopbackCorsResponse.headers.get("access-control-allow-origin"),
    "http://127.0.0.1:5173",
  );

  const devPortCorsResponse = await fetch(`${baseUrl}/api/config`, {
    headers: { Origin: "http://localhost:5000" },
  });
  assert.equal(devPortCorsResponse.status, 200);
  assert.equal(
    devPortCorsResponse.headers.get("access-control-allow-origin"),
    "http://localhost:5000",
  );

  const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "test@test.invalid", password: "wrong-password" }),
  });
  assert.ok([400, 401, 429].includes(loginResponse.status));
  assert.ok(loginResponse.headers.get("ratelimit-limit"));
  assert.ok(loginResponse.headers.get("ratelimit-remaining"));
});
