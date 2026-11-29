import type { DiagnosticResult } from "../types";

export type DiagnosisReviewStatus = "approved" | "rejected";

export interface DiagnosisReview {
  id: string;
  scanId: string;
  patientId: string;
  reviewerId: string;
  reviewerName: string;
  status: DiagnosisReviewStatus;
  result: DiagnosticResult;
  reviewedAt: string;
}

export function attachDiagnosisReviews<T extends { id: string; approvalStatus?: string }>(
  scan: T,
  reviews: DiagnosisReview[]
): T & {
  approvalStatus: DiagnosisReviewStatus | "pending";
  latestReview?: DiagnosisReview;
  diagnosisReviews: DiagnosisReview[];
} {
  const history = [...reviews]
    .filter(review => review.scanId === scan.id)
    .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt));
  const latestReview = history[0];
  return {
    ...scan,
    approvalStatus: latestReview?.status || "pending",
    latestReview,
    diagnosisReviews: history
  };
}
