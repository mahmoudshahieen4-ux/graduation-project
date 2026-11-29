import mongoose, { Document, Schema } from "mongoose";

export interface IAppointment extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  specialty: string;
  type: "consultation" | "followup" | "examination" | "telemedicine";
  status: "pending" | "confirmed" | "completed" | "cancelled" | "rejected";
  date: Date;
  time: string;
  reason?: string;
  notes?: string;
  cancellationReason?: string;
  rescheduledFrom?: string;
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

const AppointmentSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    specialty: { type: String, required: true },
    type: {
      type: String,
      enum: ["consultation", "followup", "examination", "telemedicine"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled", "rejected"],
      default: "pending",
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    reason: { type: String },
    notes: { type: String },
    cancellationReason: { type: String },
    rescheduledFrom: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IAppointment>("Appointment", AppointmentSchema);