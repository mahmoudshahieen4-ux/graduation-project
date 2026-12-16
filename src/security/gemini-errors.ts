export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

export function resolveGeminiModel(configuredModel?: string | null): string {
  return configuredModel?.trim() || DEFAULT_GEMINI_MODEL;
}

export type GeminiErrorCategory =
  | "model_not_found"
  | "invalid_api_key"
  | "quota_exceeded"
  | "service_unavailable";

export interface GeminiFailureDetails {
  category: GeminiErrorCategory;
  httpStatus: number;
  message: string;
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : undefined;
}

function readStatus(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value === "string" && /^\d{3}$/.test(value)) {
    return Number(value);
  }
  return undefined;
}

export function getGeminiFailureDetails(error: unknown): GeminiFailureDetails {
  const record = asRecord(error);
  const nestedError = asRecord(record?.error);
  const status =
    readStatus(record?.status) ??
    readStatus(record?.statusCode) ??
    readStatus(record?.code) ??
    readStatus(nestedError?.status) ??
    readStatus(nestedError?.code);
  const code = [record?.status, record?.code, nestedError?.status, nestedError?.code]
    .filter((value): value is string => typeof value === "string")
    .join(" ")
    .toUpperCase();

  if (status === 404 || code.includes("NOT_FOUND")) {
    return {
      category: "model_not_found",
      httpStatus: 502,
      message: "نموذج Gemini المحدد غير متاح. تحقق من GEMINI_MODEL.",
    };
  }
  if (
    status === 401 ||
    status === 403 ||
    code.includes("UNAUTHENTICATED") ||
    code.includes("PERMISSION_DENIED")
  ) {
    return {
      category: "invalid_api_key",
      httpStatus: 503,
      message: "تعذر التحقق من مفتاح Gemini. راجع إعدادات GEMINI_API_KEY.",
    };
  }
  if (status === 429 || code.includes("RESOURCE_EXHAUSTED")) {
    return {
      category: "quota_exceeded",
      httpStatus: 429,
      message: "تجاوزت خدمة Gemini حد الاستخدام مؤقتاً. حاول لاحقاً.",
    };
  }
  return {
    category: "service_unavailable",
    httpStatus: 503,
    message: "تعذر الوصول إلى خدمة Gemini حالياً. حاول مرة أخرى لاحقاً.",
  };
}
