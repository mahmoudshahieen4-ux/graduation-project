import assert from "node:assert/strict";
import { test } from "node:test";
import { RefreshTokenModel } from "../src/models/index.ts";
import {
  createRefreshTokenStore,
  type RefreshTokenRecord,
  type RefreshTokenRepository,
} from "../src/lib/refresh-token-store.ts";

function createPersistentRepository() {
  const records = new Map<string, RefreshTokenRecord>();
  const repository: RefreshTokenRepository = {
    async insert(token) {
      records.set(token.jti, { ...token });
    },
    async consume(jti, userId, now) {
      const token = records.get(jti);
      if (!token || token.userId !== userId || token.expiresAt <= now) return false;
      records.delete(jti);
      return true;
    },
    async delete(jti) {
      records.delete(jti);
    },
  };
  return { records, repository };
}

function token(jti: string, expiresAt = new Date(Date.now() + 60_000)): RefreshTokenRecord {
  return { jti, userId: "user-1", expiresAt };
}

test("refresh token remains consumable after recreating the store", async () => {
  const persistent = createPersistentRepository();
  const firstProcess = createRefreshTokenStore(() => true, persistent.repository);
  await firstProcess.insert(token("persisted-jti"));

  const restartedProcess = createRefreshTokenStore(() => true, persistent.repository);
  assert.equal(await restartedProcess.consume("persisted-jti", "user-1"), true);
  assert.equal(persistent.records.has("persisted-jti"), false);
});

test("refresh token rotation consumes the old token only once", async () => {
  const persistent = createPersistentRepository();
  const store = createRefreshTokenStore(() => true, persistent.repository);
  await store.insert(token("old-jti"));

  assert.equal(await store.consume("old-jti", "user-1"), true);
  assert.equal(await store.consume("old-jti", "user-1"), false);

  await store.insert(token("new-jti"));
  assert.equal(await store.consume("old-jti", "user-1"), false);
  assert.equal(await store.consume("new-jti", "user-1"), true);
});

test("expired refresh token is rejected", async () => {
  const persistent = createPersistentRepository();
  const store = createRefreshTokenStore(() => true, persistent.repository);
  await store.insert(token("expired-jti", new Date(Date.now() - 1)));

  assert.equal(await store.consume("expired-jti", "user-1"), false);
});

test("refresh token model defines unique, lookup, and TTL indexes", () => {
  const indexes = RefreshTokenModel.schema.indexes();

  assert.ok(indexes.some(([fields, options]) =>
    fields.jti === 1 && options.unique === true,
  ));
  assert.ok(indexes.some(([fields]) => fields.userId === 1));
  assert.ok(indexes.some(([fields, options]) =>
    fields.expiresAt === 1 && options.expireAfterSeconds === 0,
  ));
});
