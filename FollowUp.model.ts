import mongoose, { Document, Schema } from "mongoose";

export interface IFollowUp extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  followUpDate: Date;
  reason: string;
  requiredExaminations?: string[];
  doctorNotes?: string;
  patientInstructions?: string;
  status: "pending" | "completed" | "missed";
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

const FollowUpSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    followUpDate: { type: Date, required: true },
    reason: { type: String, required: true },
    requiredExaminations: [{ type: String }],
    doctorNotes: { type: String },
    patientInstructions: { type: String },
    status: {
      type: String,
      enum: ["pending", "completed", "missed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IFollowUp>("FollowUp", FollowUpSchema);