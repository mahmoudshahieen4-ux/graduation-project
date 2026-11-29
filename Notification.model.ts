import mongoose, { Document, Schema } from "mongoose";

export interface INotification extends Document {
  recipient: "patient" | "doctor";
  recipientId: string;
  type: "assignment" | "upload" | "approval" | " rejection" | "appointment" | "referral" | "followup" | "system";
  title: string;
  message: string;
  relatedEntity: "examination" | "report" | "diagnosis" | "appointment" | "referral" | "followup" | "prescription";
  relatedId: string;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    recipient: { type: String, enum: ["patient", "doctor"], required: true },
    recipientId: { type: Schema.Types.ObjectId, required: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedEntity: { type: String, required: true },
    relatedId: { type: Schema.Types.ObjectId, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<INotification>("Notification", NotificationSchema);