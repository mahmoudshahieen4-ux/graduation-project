import mongoose, { Document, Schema } from "mongoose";

export interface IDiagnosis extends Document {
  patient: IPatientReference;
  examination: IExaminationReference;
  doctor: IDoctorReference;
  aiGenerated: boolean;
  status: "Preliminary" | "Doctor Approved" | "Rejected" | "Under Review";
  clinicalComments?: string;
  correctedAssessment?: string;
  approvalTimestamp?: Date;
  approvedBy?: IDoctorReference;
  confidenceScore: number;
  severity: "Normal" | "Mild" | "Moderate" | "Critical";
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

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const DiagnosisSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    examination: { type: Schema.Types.ObjectId, ref: "MedicalExamination", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    aiGenerated: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["Preliminary", "Doctor Approved", "Rejected", "Under Review"],
      default: "Preliminary",
    },
    clinicalComments: { type: String },
    correctedAssessment: { type: String },
    approvalTimestamp: { type: Date },
    approvedBy: { type: Schema.Types.ObjectId, ref: "Doctor" },
    confidenceScore: { type: Number, required: true },
    severity: {
      type: String,
      enum: ["Normal", "Mild", "Moderate", "Critical"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IDiagnosis>("Diagnosis", DiagnosisSchema);