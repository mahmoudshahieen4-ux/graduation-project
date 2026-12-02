import assert from "node:assert/strict";
import test from "node:test";
import { attachDiagnosisReviews } from "../src/security/diagnosis-review.ts";
import { Severity, type DiagnosisReview } from "../src/types.ts";

const originalResult = {
  diagnosis: "Original AI assessment",
  confidence: 72,
  normalConfidence: 28,
  reportArabic: "AI preliminary report",
  findings: ["AI finding"],
  recommendedSpecialty: "Cardiology",
  severity: Severity.MILD,
  recommendations: ["AI recommendation"]
};

function review(id: string, status: "approved" | "rejected", reviewedAt: string): DiagnosisReview {
  return {
    id,
    scanId: "scan-1",
    patientId: "patient-1",
    reviewerId: "doctor-1",
    reviewerName: "Dr Reviewer",
    status,
    result: { ...originalResult, diagnosis: `Review ${id}` },
    reviewedAt
  };
}

test("review history does not replace the original AI assessment", () => {
  const scan = { id: "scan-1", result: originalResult, approvalStatus: "approved" };
  const result = attachDiagnosisReviews(scan, [review("review-1", "approved", "2026-11-23T10:00:00.000Z")]);

  assert.equal(result.result, originalResult);
  assert.equal(result.latestReview?.result.diagnosis, "Review review-1");
  assert.equal(result.latestReview?.reviewerId, "doctor-1");
  assert.equal(result.approvalStatus, "approved");
});

test("legacy approval flags do not imply approval without a historical doctor review", () => {
  const result = attachDiagnosisReviews(
    { id: "scan-1", result: originalResult, approvalStatus: "approved" },
    []
  );
  assert.equal(result.approvalStatus, "pending");
  assert.equal(result.latestReview, undefined);
});

test("latest rejection is never represented as physician-approved", () => {
  const result = attachDiagnosisReviews(
    { id: "scan-1", result: originalResult },
    [
      review("review-1", "approved", "2026-11-23T10:00:00.000Z"),
      review("review-2", "rejected", "2026-11-23T11:00:00.000Z")
    ]
  );
  assert.equal(result.approvalStatus, "rejected");
  assert.equal(result.latestReview?.status, "rejected");
  assert.equal(result.diagnosisReviews.length, 2);
});
