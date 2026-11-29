import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { isStrongJwtSecret, resolveDemoEnabled, resolveJwtSecret } from "../src/security/auth-config.ts";

test("production JWT configuration rejects missing, short, and known fallback secrets", () => {
  assert.throws(() => resolveJwtSecret(undefined, true), /strong JWT_SECRET/);
  assert.throws(() => resolveJwtSecret("too-short", true), /strong JWT_SECRET/);
  assert.throws(
    () => resolveJwtSecret("development-medical-ai-secret-change-in-production", true),
    /strong JWT_SECRET/
  );
  assert.throws(() => resolveJwtSecret("x".repeat(48), true), /strong JWT_SECRET/);
});

test("production JWT configuration accepts a sufficiently long secret", () => {
  const secret = "cryptographically-random-production-secret-value-32";
  assert.equal(isStrongJwtSecret(secret), true);
  assert.equal(resolveJwtSecret(secret, true), secret);
});

test("demo auth is enabled by default only in development and cannot enable in production", () => {
  const first = resolveJwtSecret(undefined, false);
  const second = resolveJwtSecret(undefined, false);
  assert.equal(isStrongJwtSecret(first), true);
  assert.notEqual(first, second);
  assert.equal(resolveDemoEnabled("true", true), false);
  assert.equal(resolveDemoEnabled("true", false), true);
  assert.equal(resolveDemoEnabled(undefined, false), true);
  assert.equal(resolveDemoEnabled("false", false), false);
});

test("production server startup fails before serving when JWT_SECRET is missing", () => {
  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", "-e", "import('./server.ts')"],
    {
      cwd: path.resolve(process.cwd()),
      env: {
        ...process.env,
        NODE_ENV: "production",
        JWT_SECRET: "",
        ENABLE_DEMO: "false",
        MONGODB_URI: "",
        DISABLE_MONGODB: "true"
      },
      encoding: "utf8",
      timeout: 15_000
    }
  );
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}\n${result.stderr}`, /strong JWT_SECRET/);
});
