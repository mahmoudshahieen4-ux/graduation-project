import type express from "express";
import { UserRole } from "../src/types";
import type { MedicalScan } from "../src/types";
import type { DiagnosisReview } from "../src/security/diagnosis-review";

/**
 * Everything this module needs from server.ts is injected, so it does not
 * touch storage, authentication or notification code directly.
 */
export interface PatientRecordDeps {
  requireAuth: express.RequestHandler;
  /** Existing helper: approved doctor + assigned, or own patient, or admin. */
  hasPatientAccess(authUser: any, patientId: string): Promise<boolean>;
  /** Existing helper: specialty filter for an already-authorized doctor. */
  isScanAccessibleToDoctor(authUser: any, scan: any): boolean;
  findPatientById(patientId: string): Promise<any | null>;
  listScansForPatient(patientId: string): Promise<MedicalScan[]>;
  listReviewsForScan(scanId: string): Promise<DiagnosisReview[]>;
  getMedicalHistory(patient: any): Promise<unknown[]> | unknown[];
}

const ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

type AuthedRequest = express.Request & { authUser?: any };

function byNewest(a: { uploadedAt?: string }, b: { uploadedAt?: string }) {
  return String(b.uploadedAt || "").localeCompare(String(a.uploadedAt || ""));
}

export function registerPatientRecordRoutes(app: express.Express, deps: PatientRecordDeps): void {
  /**
   * Shared gate. Returns the patient when the caller may read their records,
   * or null after sending the error response.
   *  400 bad id format | 404 unknown patient (admin only) | 403 not allowed
   * Non-admin callers get 403 for unknown ids too, so ids cannot be probed.
   */
  async function authorize(req: AuthedRequest, res: express.Response): Promise<any | null> {
    const authUser = req.authUser;
    const patientId = String(req.params.patientId || "");

    if (!authUser) {
      res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
      return null;
    }
    if (!ID_PATTERN.test(patientId)) {
      res.status(400).json({ error: "معرّف المريض غير صالح." });
      return null;
    }

    const patient = await deps.findPatientById(patientId);
    if (authUser.role === UserRole.ADMIN && !patient) {
      res.status(404).json({ error: "المريض غير موجود." });
      return null;
    }
    if (!(await deps.hasPatientAccess(authUser, patientId)) || !patient) {
      res.status(403).json({ error: "لا تملك صلاحية الاطلاع على سجلات هذا المريض." });
      return null;
    }
    return patient;
  }

  /** Scans the caller may see: assigned doctors are further filtered by specialty. */
  async function visibleScans(authUser: any, patientId: string): Promise<MedicalScan[]> {
    const all = await deps.listScansForPatient(patientId);
    return all
      .filter((scan) => deps.isScanAccessibleToDoctor(authUser, scan))
      .sort(byNewest);
  }

  function patientSummary(patient: any) {
    return {
      id: patient.id,
      name: patient.name,
      age: patient.age ?? null,
      gender: patient.gender ?? null,
    };
  }

  // 1) Medical history
  app.get("/api/patients/:patientId/medical-history", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const history = await deps.getMedicalHistory(patient);
      return res.json({
        patient: patientSummary(patient),
        history: Array.isArray(history) ? history : [],
      });
    } catch (error) {
      console.error("medical-history route error:", error);
      return res.status(500).json({ error: "تعذر تحميل التاريخ الطبي." });
    }
  });

  // 2) Scans
  app.get("/api/patients/:patientId/scans", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const scans = await visibleScans((req as AuthedRequest).authUser, patient.id);
      return res.json({ patient: patientSummary(patient), scans });
    } catch (error) {
      console.error("scans route error:", error);
      return res.status(500).json({ error: "تعذر تحميل الفحوصات." });
    }
  });

  // 3) Diagnoses (AI result + physician review history, without the image)
  app.get("/api/patients/:patientId/diagnoses", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const scans = await visibleScans((req as AuthedRequest).authUser, patient.id);
      const diagnoses = await Promise.all(
        scans.map(async (scan) => ({
          scanId: scan.id,
          scanType: scan.scanType,
          specialty: scan.specialty ?? null,
          uploadedAt: scan.uploadedAt,
          status: scan.status,
          approvalStatus: scan.approvalStatus ?? null,
          result: scan.result ?? null,
          reviews: await deps.listReviewsForScan(scan.id),
        }))
      );
      return res.json({ patient: patientSummary(patient), diagnoses });
    } catch (error) {
      console.error("diagnoses route error:", error);
      return res.status(500).json({ error: "تعذر تحميل التشخيصات." });
    }
  });
}