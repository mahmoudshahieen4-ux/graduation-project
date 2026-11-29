import mongoose, { Document, Schema } from "mongoose";

export interface IAIModel extends Document {
  name: string;
  version: string;
  type: "imaging" | "laboratory" | "nlp" | "chat";
  supportedTasks: string[];
  supportedExaminationTypes?: string[];
  datasetInfo?: string;
  validationMetrics?: {
    accuracy?: number;
    precision?: number;
    recall?: number;
    f1Score?: number;
  };
  deploymentStatus: "development" | "testing" | "deployed" | "deprecated";
  lastUpdate: Date;
  performance: {
    totalPredictions: number;
    errorRate: number;
    avgResponseTime: number;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AIModelSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    version: { type: String, required: true },
    type: {
      type: String,
      enum: ["imaging", "laboratory", "nlp", "chat"],
      required: true,
    },
    supportedTasks: { type: [String], required: true },
    supportedExaminationTypes: [{ type: String }],
    datasetInfo: { type: String },
    validationMetrics: {
      accuracy: { type: Number },
      precision: { type: Number },
      recall: { type: Number },
      f1Score: { type: Number },
    },
    deploymentStatus: {
      type: String,
      enum: ["development", "testing", "deployed", "deprecated"],
      default: "development",
    },
    lastUpdate: { type: Date, default: Date.now },
    performance: {
      totalPredictions: { type: Number, default: 0 },
      errorRate: { type: Number, default: 0 },
      avgResponseTime: { type: Number, default: 0 },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IAIModel>("AIModel", AIModelSchema);