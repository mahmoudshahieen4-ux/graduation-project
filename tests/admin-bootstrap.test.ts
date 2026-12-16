import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { test } from "node:test";
import { AdminBootstrapError, bootstrapAdmin } from "../scripts/create-admin.ts";
import type { AdminBootstrapDependencies } from "../scripts/create-admin.ts";
import { UserRole } from "../src/types.ts";

const validEnvironment = {
  NODE_ENV: "production",
  ADMIN_EMAIL: "  ADMIN@Example.Test ",
  ADMIN_PASSWORD: "synthetic-admin-password",
  ADMIN_NAME: "  Test Admin ",
  MONGODB_URI: "mongodb://staging.example.test/medical-demo",
};

function createFakeDependencies(existingUser?: { role: string }) {
  const users = new Map<string, { role: string; [key: string]: unknown }>();
  if (existingUser) users.set("admin@example.test", existingUser);
  let connectCount = 0;
  let disconnectCount = 0;
  let createCount = 0;
  let hashRounds = 0;

  const dependencies: AdminBootstrapDependencies = {
    async connect() {
      connectCount++;
    },
    async disconnect() {
      disconnectCount++;
    },
    async findByEmail(email) {
      return users.get(email) || null;
    },
    async hashPassword(_password, rounds) {
      hashRounds = rounds;
      return "test-bcrypt-hash";
    },
    async createUser(user) {
      createCount++;
      users.set(user.email, user);
    },
  };

  return {
    dependencies,
    users,
    get connectCount() { return connectCount; },
    get disconnectCount() { return disconnectCount; },
    get createCount() { return createCount; },
    get hashRounds() { return hashRounds; },
  };
}

test("admin bootstrap normalizes email, hashes at 12 rounds, and is idempotent in production", async () => {
  const fake = createFakeDependencies();
  const firstResult = await bootstrapAdmin(validEnvironment, fake.dependencies);
  const secondResult = await bootstrapAdmin(validEnvironment, fake.dependencies);

  assert.equal(firstResult, "created");
  assert.equal(secondResult, "already exists");
  assert.equal(fake.users.size, 1);
  assert.equal(fake.createCount, 1);
  assert.equal(fake.connectCount, 2);
  assert.equal(fake.disconnectCount, 2);
  assert.equal(fake.hashRounds, 12);

  const user = fake.users.get("admin@example.test");
  assert.equal(user?.name, "Test Admin");
  assert.equal(user?.role, UserRole.ADMIN);
  assert.equal(user?.passwordHash, "test-bcrypt-hash");
  assert.match(String(user?.id), /^u-\d+-[a-f0-9]{8}$/);
});

test("admin bootstrap refuses to promote an existing non-admin account", async () => {
  const fake = createFakeDependencies({ role: UserRole.DOCTOR });

  await assert.rejects(
    bootstrapAdmin(validEnvironment, fake.dependencies),
    (error: unknown) =>
      error instanceof AdminBootstrapError &&
      /البريد الإلكتروني مستخدم لحساب ليس حساب مسؤول/.test(error.message),
  );
  assert.equal(fake.createCount, 0);
  assert.equal(fake.disconnectCount, 1);
});

test("admin bootstrap validates required environment and password length before connecting", async () => {
  const fake = createFakeDependencies();

  await assert.rejects(
    bootstrapAdmin({ ...validEnvironment, ADMIN_PASSWORD: "short" }, fake.dependencies),
    /12 حرفاً/,
  );
  await assert.rejects(
    bootstrapAdmin({ ...validEnvironment, ADMIN_EMAIL: "" }, fake.dependencies),
    /يجب ضبط ADMIN_EMAIL/,
  );
  assert.equal(fake.connectCount, 0);
});

test("admin bootstrap reports connection failures without exposing the connection URI", async () => {
  const fake = createFakeDependencies();
  fake.dependencies.connect = async () => {
    throw new Error("mongodb://user:private-password@staging.example.test");
  };

  await assert.rejects(
    bootstrapAdmin(validEnvironment, fake.dependencies),
    (error: unknown) =>
      error instanceof AdminBootstrapError &&
      /تعذر الاتصال بقاعدة البيانات/.test(error.message) &&
      !error.message.includes("private-password"),
  );
  assert.equal(fake.disconnectCount, 1);
});

test("admin CLI reports missing configuration without echoing the supplied password", () => {
  const script = resolve(process.cwd(), "scripts", "create-admin.ts");
  const tsxCli = resolve(process.cwd(), "node_modules", "tsx", "dist", "cli.mjs");
  const sentinelPassword = "never-echo-this-password";
  const result = spawnSync(process.execPath, [tsxCli, script], {
    encoding: "utf8",
    env: {
      ...process.env,
      NODE_ENV: "production",
      ADMIN_PASSWORD: sentinelPassword,
      ADMIN_EMAIL: "",
      ADMIN_NAME: "",
      MONGODB_URI: "",
    },
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /يجب ضبط ADMIN_EMAIL/);
  assert.doesNotMatch(result.stdout + result.stderr, new RegExp(sentinelPassword));
});
