import { Severity, type DiagnosticResult } from "../types";

export interface GeminiAnalysis {
  detectedType: "XRAY" | "CT" | "MRI" | "LAB_ANALYSIS" | "UNKNOWN";
  result: DiagnosticResult;
}

function normalizeSeverity(value: unknown): Severity | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase();
  if (normalized === "NORMAL") return Severity.NORMAL;
  if (normalized === "MILD") return Severity.MILD;
  if (normalized === "MODERATE") return Severity.MODERATE;
  if (normalized === "CRITICAL") return Severity.CRITICAL;
  if (Object.values(Severity).includes(value as Severity)) return value as Severity;
  return null;
}

export function parseGeminiAnalysis(text: string): GeminiAnalysis {
  const trimmedText = text.trim();
  const fencedJson = trimmedText.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const normalizedText = (fencedJson?.[1] || trimmedText)
    .replace(/^\uFEFF/, "")
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(normalizedText) as Record<string, unknown>;
  } catch {
    const jsonObject = normalizedText.match(/\{[\s\S]*\}/);
    if (!jsonObject) throw new Error("Gemini returned no valid JSON analysis.");
    parsed = JSON.parse(jsonObject[0]) as Record<string, unknown>;
  }
  const detectedType = typeof parsed.detectedType === "string"
    ? parsed.detectedType.trim().toUpperCase()
    : parsed.detectedType;
  const confidence = parsed.confidence;
  const normalConfidence = parsed.normalConfidence;
  const severity = normalizeSeverity(parsed.severity);

  if (detectedType === "UNKNOWN") {
    return {
      detectedType: "UNKNOWN",
      result: {
        diagnosis: "",
        confidence: 0,
        normalConfidence: 0,
        reportArabic: "",
        findings: [],
        recommendedSpecialty: "",
        severity: Severity.NORMAL,
        recommendations: []
      }
    };
  }

  if (
    (detectedType !== "XRAY" && detectedType !== "CT" && detectedType !== "MRI" &&
      detectedType !== "LAB_ANALYSIS" && detectedType !== "UNKNOWN") ||
    typeof parsed.diagnosis !== "string" || !parsed.diagnosis.trim() ||
    typeof parsed.reportArabic !== "string" || !parsed.reportArabic.trim() ||
    typeof confidence !== "number" || !Number.isFinite(confidence) || confidence < 0 || confidence > 100 ||
    typeof normalConfidence !== "number" || !Number.isFinite(normalConfidence) ||
      normalConfidence < 0 || normalConfidence > 100 || confidence + normalConfidence > 100 ||
    typeof parsed.recommendedSpecialty !== "string" || !parsed.recommendedSpecialty.trim() ||
    !severity ||
    !Array.isArray(parsed.findings) || !parsed.findings.every(item => typeof item === "string") ||
    !Array.isArray(parsed.recommendations) || !parsed.recommendations.every(item => typeof item === "string")
  ) {
    throw new Error("Gemini returned an incomplete or invalid analysis.");
  }

  return {
    detectedType,
    result: {
      diagnosis: parsed.diagnosis.trim(),
      confidence,
      normalConfidence,
      reportArabic: parsed.reportArabic.trim(),
      findings: parsed.findings,
      recommendedSpecialty: parsed.recommendedSpecialty.trim(),
      severity,
      recommendations: parsed.recommendations
    }
  };
}
