import express from "express";
import { MedicalScanModel } from "../src/models/MedicalScan";
import { DiagnosisReviewModel } from "../src/models/DiagnosisReview";
import { UserModel } from "../src/models/MedicalUser";
import { UserRole } from "../src/types";
import { findUserById, isDoctorApproved, canAccessPatient } from "../src/security/auth-config";

export function registerPatientRecordRoutes(app: express.Application, options: {
  requireAuth: any;
  hasPatientAccess: any;
  isScanAccessibleToDoctor: any;
  findPatientById: any;
  listScansForPatient: any;
  listReviewsForScan: any;
  getMedicalHistory: any;
}) {
  // GET /api/patients/:id - Get patient details
  app.get("/api/patients/:id", options.requireAuth, async (req, res) => {
    try {
      const authUser = (req as express.Request & { authUser?: any }).authUser;
      const patientId = req.params.id;

      if (!authUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check patient access
      const patientAccess = await options.hasPatientAccess(authUser, patientId);
      if (!patientAccess) {
        return res.status(403).json({ error: "لا تملك صلاحية الوصول إلى بيانات هذا المريض." });
      }

      const patient = await options.findPatientById(patientId);
      if (!patient) {
        return res.status(404).json({ error: "المريض غير موجود." });
      }

      res.json({ patientId: patient.id, name: patient.name, role: patient.role });
    } catch (error) {
      console.error("Error fetching patient details:", error);
      res.status(500).json({ error: "تعذر جلب بيانات المريض." });
    }
  });

  // GET /api/patients/:id/medical-history - Get patient's medical history
  app.get("/api/patients/:id/medical-history", options.requireAuth, async (req, res) => {
    try {
      const authUser = (req as express.Request & { authUser?: any }).authUser;
      const patientId = req.params.id;

      if (!authUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check patient access
      const patientAccess = await options.hasPatientAccess(authUser, patientId);
      if (!patientAccess) {
        return res.status(403).json({ error: "لا تملك صلاحية الوصول إلى السجل الطبي." });
      }

      const patient = await options.findPatientById(patientId);
      if (!patient) {
        return res.status(404).json({ error: "المريض غير موجود." });
      }

      const medicalHistory = options.getMedicalHistory(patient);
      res.json({ patientId: patient.id, name: patient.name, medicalHistory });
    } catch (error) {
      console.error("Error fetching medical history:", error);
      res.status(500).json({ error: "تعذر جلب السجل الطبي." });
    }
  });

  // GET /api/patients/:id/scans - Get all scans for a patient
  app.get("/api/patients/:id/scans", options.requireAuth, async (req, res) => {
    try {
      const authUser = (req as express.Request & { authUser?: any }).authUser;
      const patientId = req.params.id;

      if (!authUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check patient access
      const patientAccess = await options.hasPatientAccess(authUser, patientId);
      if (!patientAccess) {
        return res.status(403).json({ error: "لا تملك صلاحية الوصول إلى الفحوصات." });
      }

      const scans = await options.listScansForPatient(patientId);
      res.json({ patientId, scans });
    } catch (error) {
      console.error("Error fetching scans:", error);
      res.status(500).json({ error: "تعذر جلب الفحوصات." });
    }
  });

  // GET /api/patients/:id/scans/:scanId/reviews - Get reviews for a scan
  app.get("/api/patients/:id/scans/:scanId/reviews", options.requireAuth, async (req, res) => {
    try {
      const authUser = (req as express.Request & { authUser?: any }).authUser;
      const scanId = req.params.scanId;

      if (!authUser) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      // Check if doctor can access this scan
      const scanAccessible = options.isScanAccessibleToDoctor(authUser, {
        id: scanId,
        specialty: "",
      } as any);

      if (!authUser.role || authUser.role !== UserRole.DOCTOR) {
        // For non-doctors, check patient access
        const patientId = req.params.id;
        if (patientId) {
          const patientAccess = await options.hasPatientAccess(authUser, patientId);
          if (!patientAccess) {
            return res.status(403).json({ error: "لا تملك صلاحية عرض مراجعات هذا الفحص." });
          }
        }
      }

      const reviews = await options.listReviewsForScan(scanId);
      res.json({ scanId, reviews });
    } catch (error) {
      console.error("Error fetching scan reviews:", error);
      res.status(500).json({ error: "تعذر جلب مراجعات الفحص." });
    }
  });

  console.log("Patient records routes registered successfully");
}