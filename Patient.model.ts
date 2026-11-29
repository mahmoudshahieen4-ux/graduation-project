import mongoose, { Document, Schema } from "mongoose";

export interface IPatient extends Document {
  user: IUserReference;
  dateOfBirth?: Date;
  bloodType?: string;
  allergies?: string[];
  chronicConditions?: string[];
  currentMedications?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  address?: string;
  emergencyPhone?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

const PatientSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dateOfBirth: { type: Date },
    bloodType: { type: String },
    allergies: [{ type: String }],
    chronicConditions: [{ type: String }],
    currentMedications: [{ type: String }],
    emergencyContact: {
      name: { type: String },
      relationship: { type: String },
      phone: { type: String },
    },
    address: { type: String },
    emergencyPhone: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IPatient>("Patient", PatientSchema);