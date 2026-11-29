import mongoose, { Document, Schema } from "mongoose";

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

export interface IDoctor extends Document {
  user: IUserReference;
  specialty: string[] | string;
  qualifications?: string;
  university?: string;
  yearsOfExperience?: number;
  certifications?: string[];
  professionalAchievements?: string;
  description?: string;
  areasOfExpertise?: string;
  languages?: string[];
  availability?: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  verificationStatus: "pending" | "verified" | "rejected";
  avgRating?: number;
  totalReviews?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

const DoctorSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    specialty: [{ type: Schema.Types.ObjectId, ref: "Specialty" }],
    qualifications: { type: String },
    university: { type: String },
    yearsOfExperience: { type: Number },
    certifications: [{ type: String }],
    professionalAchievements: { type: String },
    description: { type: String },
    areasOfExpertise: { type: String },
    languages: [{ type: String }],
    availability: {
      days: [{ type: String }],
      startTime: { type: String },
      endTime: { type: String },
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    avgRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IDoctor>("Doctor", DoctorSchema);