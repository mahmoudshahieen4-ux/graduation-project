import mongoose, { Document, Schema } from "mongoose";

export interface IMedicalReport extends Document {
  patient: IPatientReference;
  examination: IExaminationReference;
  specialty: string;
  examinationType: string;
  aiAnalysis?: IAIAnalysis;
  preliminaryDiagnosis?: string;
  doctorReviewStatus: "Uploaded" | "Processing" | "Analysis Completed" | "Pending Doctor Review" | "Under Review" | "Doctor Approved" | "Rejected" | "Additional Examination Required";
  reviewingDoctor?: IDoctorReference;
  doctorComments?: string;
  approvalDate?: Date;
  reportVersion: number;
  confidenceScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IExaminationReference {
  id: string;
  scanType: string;
}

interface IAIAnalysis {
  diagnosis: string;
  confidence: number;
  normalConfidence: number;
  findings: string[];
  recommendations: string[];
  severity: string;
  reportArabic: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const MedicalReportSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    examination: { type: Schema.Types.ObjectId, ref: "MedicalExamination" },
    specialty: { type: String, required: true },
    examinationType: { type: String, required: true },
    aiAnalysis: {
      diagnosis: { type: String },
      confidence: { type: Number },
      normalConfidence: { type: Number },
      findings: [{ type: String }],
      recommendations: [{ type: String }],
      severity: { type: String },
      reportArabic: { type: String },
    },
    preliminaryDiagnosis: { type: String },
    doctorReviewStatus: {
      type: String,
      enum: [
        "Uploaded",
        "Processing",
        "Analysis Completed",
        "Pending Doctor Review",
        "Under Review",
        "Doctor Approved",
        "Rejected",
        "Additional Examination Required",
      ],
      default: "Uploaded",
    },
    reviewingDoctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    doctorComments: { type: String },
    approvalDate: { type: Date },
    reportVersion: { type: Number, default: 1 },
    confidenceScore: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model<IMedicalReport>("MedicalReport", MedicalReportSchema);