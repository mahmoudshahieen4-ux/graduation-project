import assert from "node:assert/strict";
import test from "node:test";
import { resolveDemoEnabled } from "../src/security/auth-config.ts";

test("demo mode is restricted to non-production environments", () => {
  assert.equal(resolveDemoEnabled("true", true), false);
  assert.equal(resolveDemoEnabled(undefined, true), false);
  assert.equal(resolveDemoEnabled("true", false), true);
  assert.equal(resolveDemoEnabled(undefined, false), true);
  assert.equal(resolveDemoEnabled("false", false), false);
});
