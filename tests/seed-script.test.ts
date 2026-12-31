import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { test } from "node:test";
import { SPECIALTY_KEYS } from "../src/shared/specialties.ts";
import { DOCTORS_PER_SPECIALTY } from "../scripts/seed.ts";
import { existsSync } from "node:fs";

const seedScript = resolve(process.cwd(), "scripts", "seed.ts");
const tsxCli = resolve(process.cwd(), "node_modules", "tsx", "dist", "cli.mjs");

test("seed script creates 8 fake doctors per specialty", () => {
  assert.equal(SPECIALTY_KEYS.length * DOCTORS_PER_SPECIALTY, 200);
  assert.equal(DOCTORS_PER_SPECIALTY, 8);
});

test("local account and scan artwork is available", () => {
  for (let index = 1; index <= 6; index++) {
    assert.equal(existsSync(resolve(process.cwd(), "public", "avatars", `doctor-${index}.svg`)), true);
  }
  for (let index = 1; index <= 4; index++) {
    assert.equal(existsSync(resolve(process.cwd(), "public", "avatars", `patient-${index}.svg`)), true);
  }
  assert.equal(existsSync(resolve(process.cwd(), "public", "scan-mri.svg")), true);
  assert.equal(existsSync(resolve(process.cwd(), "public", "scan-ct.svg")), true);
});

test("seed script refuses production before connecting to a database", () => {
  const result = spawnSync(
    process.execPath,
    [tsxCli, seedScript],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "production",
        MONGODB_URI: "",
      },
    },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /لا يُسمح بتشغيل أداة البيانات التجريبية في بيئة الإنتاج/);
});

test("seed script requires an explicit development database URI", () => {
  const result = spawnSync(
    process.execPath,
    [tsxCli, seedScript],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "test",
        MONGODB_URI: "",
      },
    },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /اضبط MONGODB_URI لقاعدة تطوير أو staging معزولة/);
});

test("seed script requires a private seed password before connecting", () => {
  const result = spawnSync(
    process.execPath,
    [tsxCli, seedScript],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "development",
        MONGODB_URI: "mongodb://127.0.0.1:27017/seed-test",
        SEED_PASSWORD: "",
      },
    },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /اضبط SEED_PASSWORD على كلمة مرور لا تقل عن 12 حرفاً/);
});

test("seed script requires explicit opt-in before writing to remote MongoDB", () => {
  const result = spawnSync(
    process.execPath,
    [tsxCli, seedScript],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "development",
        MONGODB_URI: "mongodb+srv://staging.example.test/medical-demo",
        SEED_PASSWORD: "synthetic-seed-password",
        SEED_ALLOW_REMOTE_MONGODB: "",
      },
    },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /يتطلب تعبئة قاعدة MongoDB البعيدة/);
  assert.doesNotMatch(result.stderr, /synthetic-seed-password/);
});
