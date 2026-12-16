import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createStorageAdapterFromEnv,
  LocalDiskAdapter,
  S3StorageAdapter,
} from "../src/storage/index.ts";

test("development defaults to local object storage", () => {
  const adapter = createStorageAdapterFromEnv({ NODE_ENV: "development" }, false);
  assert.ok(adapter instanceof LocalDiskAdapter);
});

test("production requires an S3-compatible object store", () => {
  assert.throws(
    () => createStorageAdapterFromEnv({ NODE_ENV: "production" }, true),
    /Production requires S3 storage/,
  );
});

test("S3-compatible configuration requires complete credentials", () => {
  assert.throws(
    () => createStorageAdapterFromEnv({
      NODE_ENV: "production",
      STORAGE_DRIVER: "s3",
      S3_BUCKET_NAME: "medical-test-bucket",
      S3_ENDPOINT: "http://127.0.0.1:9000",
      S3_ACCESS_KEY_ID: "test-access-key",
    }, true),
    /Both S3 access key and secret key/,
  );
});

test("S3-compatible configuration creates the production adapter", () => {
  const adapter = createStorageAdapterFromEnv({
    NODE_ENV: "production",
    STORAGE_DRIVER: "s3",
    S3_BUCKET_NAME: "medical-test-bucket",
    S3_ENDPOINT: "http://127.0.0.1:9000",
    S3_ACCESS_KEY_ID: "test-access-key",
    S3_SECRET_ACCESS_KEY: "test-secret-key",
  }, true);
  assert.ok(adapter instanceof S3StorageAdapter);
});

test("S3 presigned URLs enforce the supported expiry bound", async () => {
  const adapter = new S3StorageAdapter({
    S3_BUCKET_NAME: "medical-test-bucket",
    S3_ENDPOINT: "http://127.0.0.1:9000",
    S3_REGION: "us-east-1",
    S3_ACCESS_KEY_ID: "test-access-key",
    S3_SECRET_ACCESS_KEY: "test-secret-key",
  });
  const signedUrl = await adapter.getSignedUrl("scans/test-image.png", 1_000_000);
  assert.equal(new URL(signedUrl).searchParams.get("X-Amz-Expires"), "604800");
});
