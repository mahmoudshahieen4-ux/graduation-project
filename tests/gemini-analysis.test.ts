import assert from "node:assert/strict";
import test from "node:test";
import { parseGeminiAnalysis } from "../src/security/gemini-analysis.ts";
import {
  getGeminiFailureDetails,
  resolveGeminiModel,
} from "../src/security/gemini-errors.ts";
import { MedicalScanModel } from "../src/models/index.ts";

const validPayload = {
  detectedType: "XRAY",
  diagnosis: "Model-generated preliminary assessment",
  confidence: 68,
  normalConfidence: 32,
  severity: "Mild",
  findings: ["finding"],
  recommendations: ["recommendation"],
  recommendedSpecialty: "Pulmonology",
  reportArabic: "Preliminary report"
};

test("Gemini analysis parser preserves model-provided values without defaults", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify(validPayload));
  assert.equal(analysis.detectedType, "XRAY");
  assert.equal(analysis.result.confidence, 68);
  assert.equal(analysis.result.normalConfidence, 32);
  assert.equal(analysis.result.diagnosis, validPayload.diagnosis);
});

test("Gemini analysis parser rejects missing or out-of-range model confidence", () => {
  const { confidence: _confidence, ...withoutConfidence } = validPayload;
  assert.throws(() => parseGeminiAnalysis(JSON.stringify(withoutConfidence)));
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, confidence: 101 })));
});

test("Gemini analysis parser rejects empty/unknown diagnoses and fabricated fallback fields", () => {
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, diagnosis: "" })));
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, findings: "missing list" })));
});

test("Gemini analysis parser handles unknown scans without accepting a diagnosis", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify({
    detectedType: "UNKNOWN",
    diagnosis: "",
    confidence: 0,
    normalConfidence: 0,
    severity: "NORMAL",
    findings: [],
    recommendations: [],
    recommendedSpecialty: "",
    reportArabic: ""
  }));
  assert.equal(analysis.detectedType, "UNKNOWN");
  assert.equal(analysis.result.diagnosis, "");
});

test("Gemini analysis parser normalizes uppercase severity values", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify({ ...validPayload, severity: "CRITICAL" }));
  assert.equal(analysis.result.severity, "Critical");
});

test("Gemini analysis parser accepts JSON code fences and surrounding text", () => {
  const fenced = "```json\n" + JSON.stringify(validPayload) + "\n```";
  assert.equal(parseGeminiAnalysis(fenced).detectedType, "XRAY");
  assert.equal(parseGeminiAnalysis("Response:\n" + JSON.stringify(validPayload) + "\nDone").detectedType, "XRAY");
});

test("Gemini model configuration uses a trimmed value or the supported default", () => {
  assert.equal(resolveGeminiModel(" gemini-custom "), "gemini-custom");
  assert.equal(resolveGeminiModel("  "), "gemini-2.5-flash");
});

test("Gemini upstream failures map to safe Arabic messages and appropriate statuses", () => {
  assert.deepEqual(getGeminiFailureDetails({ status: 404 }), {
    category: "model_not_found",
    httpStatus: 502,
    message: "نموذج Gemini المحدد غير متاح. تحقق من GEMINI_MODEL.",
  });
  assert.equal(getGeminiFailureDetails({ status: 403 }).httpStatus, 503);
  assert.equal(getGeminiFailureDetails({ status: 429 }).httpStatus, 429);
  assert.equal(getGeminiFailureDetails(new Error("secret upstream message")).message.includes("secret"), false);
});

test("Mongo scan documents preserve the explicit demo-result marker", () => {
  const scan = new MedicalScanModel({
    id: "demo-scan",
    patientId: "demo-patient",
    patientName: "مريض تجريبي",
    scanType: "XRAY",
    uploadedAt: new Date().toISOString(),
    status: "completed",
    isDemoResult: true,
  });
  assert.equal(scan.isDemoResult, true);
});
