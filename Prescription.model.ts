import mongoose, { Document, Schema } from "mongoose";

export interface IPrescription extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  prescriptionDate: Date;
  warnings?: string[];
  status: "active" | "completed" | "cancelled";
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

const PrescriptionSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    medicationName: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
    instructions: { type: String },
    warnings: [{ type: String }],
    status: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IPrescription>("Prescription", PrescriptionSchema);