import mongoose, { Document, Schema } from "mongoose";

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

export interface IAuditLog extends Document {
  user: IUserReference;
  action: string;
  entity: "user" | "doctor" | "patient" | "examination" | "report" | "diagnosis" | "appointment" | "prescription" | "referral" | "followup";
  entityId: string;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    entity: {
      type: String,
      enum: [
        "user",
        "doctor",
        "patient",
        "examination",
        "report",
        "diagnosis",
        "appointment",
        "prescription",
        "referral",
        "followup",
      ],
      required: true,
    },
    entityId: { type: String, required: true },
    details: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IAuditLog>("AuditLog", AuditLogSchema);