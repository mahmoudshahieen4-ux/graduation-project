import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { test } from "node:test";

const seedScript = resolve(process.cwd(), "scripts", "seed.ts");
const tsxCli = resolve(process.cwd(), "node_modules", "tsx", "dist", "cli.mjs");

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
  assert.match(result.stderr, /disabled when NODE_ENV=production/);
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
  assert.match(result.stderr, /Set MONGODB_URI to a development or isolated staging database/);
});
