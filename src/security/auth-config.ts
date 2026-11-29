import { randomBytes } from "node:crypto";

const REJECTED_SECRETS = new Set([
  "development-medical-ai-secret-change-in-production",
  "secret",
  "change-me",
  "your-secret-key",
  "my_jwt_secret"
]);

export function isStrongJwtSecret(secret: string): boolean {
  const normalized = secret.trim();
  return Buffer.byteLength(normalized, "utf8") >= 32 &&
    !REJECTED_SECRETS.has(normalized.toLowerCase()) &&
    !/^([a-z0-9])\1+$/i.test(normalized);
}

export function resolveJwtSecret(secret: string | undefined, isProduction: boolean): string {
  const normalized = secret?.trim() || "";
  if (isProduction && !isStrongJwtSecret(normalized)) {
    throw new Error("Production requires a strong JWT_SECRET of at least 32 bytes.");
  }
  return normalized || randomBytes(32).toString("hex");
}

export function resolveDemoEnabled(setting: string | undefined, isProduction: boolean): boolean {
  return !isProduction && (setting === undefined || setting === "true");
}
