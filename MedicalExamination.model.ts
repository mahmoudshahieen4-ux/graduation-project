import mongoose, { Document, Schema } from "mongoose";

export interface IMedicalExamination extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  specialty: string;
  scanType: "X-Ray" | "MRI" | "CT Scan" | "Ultrasound" | "Laboratory" | "Other";
  status: "pending" | "processing" | "completed" | "failed";
  fileUrl: string; // Base64 or path to stored file
  aiResult?: IAIResult;
  findings?: string[];
  preliminaryDiagnosis?: string;
  severity?: "Normal" | "Mild" | "Moderate" | "Critical";
  uploadedAt: Date;
  processedAt?: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

interface IAIResult {
  diagnosis: string;
  confidence: number;
  severity: string;
  findings: string[];
  reportArabic: string;
  recommendedSpecialty: string;
}

const MedicalExaminationSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    specialty: { type: String, required: true },
    scanType: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    fileUrl: { type: String, required: true },
    aiResult: {
      diagnosis: { type: String },
      confidence: { type: Number },
      severity: { type: String },
      findings: [{ type: String }],
      reportArabic: { type: String },
      recommendedSpecialty: { type: String },
    },
    findings: [{ type: String }],
    preliminaryDiagnosis: { type: String },
    severity: {
      type: String,
      enum: ["Normal", "Mild", "Moderate", "Critical"],
      default: "Normal",
    },
    uploadedAt: { type: Date, default: Date.now },
    processedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IMedicalExamination>("MedicalExamination", MedicalExaminationSchema);