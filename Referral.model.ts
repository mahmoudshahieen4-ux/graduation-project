import mongoose, { Document, Schema } from "mongoose";

export interface IReferral extends Document {
  patient: IPatientReference;
  referringDoctor: IDoctorReference;
  receivingDoctor: IDoctorReference;
  specialty: string;
  reason: string;
  medicalAttachments?: string[];
  referralDate: Date;
  status: "pending" | "accepted" | "rejected" | "completed";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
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

const ReferralSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    referringDoctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    receivingDoctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    specialty: { type: String, required: true },
    reason: { type: String, required: true },
    medicalAttachments: [{ type: String }],
    referralDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "completed"],
      default: "pending",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IReferral>("Referral", ReferralSchema);