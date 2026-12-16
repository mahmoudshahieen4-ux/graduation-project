/**
 * Step 2.1: MongoDB Models with Proper Schemas and Indexes
 * 
 * Complete Mongoose schemas for all entities with:
 * - Type validation
 * - Required fields
 * - Indexes for performance
 * - Timestamps
 */

import mongoose, { Schema, Document } from "mongoose";

// ==========================================
// User Model
// ==========================================

export interface IUser extends Document {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: "doctor" | "patient" | "admin";
  avatarUrl?: string;
  phone?: string;
  age?: number;
  gender?: string;
  
  // Doctor-specific fields
  specialty?: string;
  specialtyLabel?: string;
  verificationStatus?: "pending" | "approved" | "verified" | "rejected" | "suspended";
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  qualifications?: string;
  certifications?: string[];
  yearsOfExperience?: number;
  licenseNumber?: string;
  
  // Patient-specific fields
  assignedDoctorIds?: string[];
  medicalHistory?: string;
  
  // Password security (Step 1.3)
  failedLoginAttempts?: number;
  lockedUntil?: Date;
  lastPasswordChange?: Date;
  
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    id: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { 
      type: String, 
      required: true, 
      enum: ["doctor", "patient", "admin"],
      index: true 
    },
    avatarUrl: String,
    phone: String,
    age: { type: Number, min: 0, max: 150 },
    gender: { type: String, enum: ["male", "female", "other"] },
    
    // Doctor fields
    specialty: { type: String, index: true },
    specialtyLabel: String,
    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "verified", "rejected", "suspended"],
      default: "pending",
      index: true,
    },
    reviewedBy: String,
    reviewedByName: String,
    reviewedAt: String,
    approvedAt: { type: String, index: true },
    rejectedAt: String,
    rejectionReason: String,
    qualifications: String,
    certifications: [String],
    yearsOfExperience: { type: Number, min: 0 },
    licenseNumber: String,
    
    // Patient fields
    assignedDoctorIds: { type: [String], default: [], index: true },
    medicalHistory: String,
    
    // Security fields
    failedLoginAttempts: { type: Number, default: 0 },
    lockedUntil: Date,
    lastPasswordChange: Date,
  },
  { 
    timestamps: true,
    collection: "users"
  }
);

// Indexes for performance
userSchema.index({ email: 1 });
userSchema.index({ role: 1, verificationStatus: 1 });
userSchema.index({ assignedDoctorIds: 1 });
userSchema.index({ specialty: 1, verificationStatus: 1 });

export const UserModel = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

// ==========================================
// Medical Scan Model
// ==========================================

export interface IMedicalScan extends Document {
  id: string;
  isDemoResult?: boolean;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: string;
  doctorName?: string;
  scanType: string;
  specialty?: string;
  kind?: "xray" | "lab" | "other";
  uploadedAt: string;
  
  // Step 2.3: Object storage fields (new scans use these)
  storageKey?: string;
  mimeType?: string;
  fileSize?: number;
  
  // Legacy field (kept for backward compatibility during migration)
  imageUrl?: string;
  
  status: "completed" | "pending" | "failed";
  result?: {
    diagnosis: string;
    confidence: number;
    normalConfidence: number;
    reportArabic: string;
    findings: string[];
    recommendedSpecialty: string;
    severity: "Normal" | "Mild" | "Moderate" | "Critical";
    recommendations: string[];
  };
  typeMismatchWarning?: string;
  diagnosisSource?: string;
  approvalStatus?: "pending" | "approved" | "rejected";
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  /** Optimistic concurrency version. Increments on each diagnosis edit. */
  version?: number;
  createdAt: Date;
  updatedAt: Date;
}

const scanSchema = new Schema<IMedicalScan>(
  {
    id: { type: String, required: true, unique: true },
    isDemoResult: { type: Boolean, default: false },
    patientId: { type: String, required: true, index: true },
    patientName: { type: String, required: true },
    patientAge: { type: Number, min: 0, max: 150 },
    patientGender: { type: String, enum: ["male", "female", "other"] },
    doctorName: String,
    scanType: { type: String, required: true },
    specialty: { type: String, index: true },
    kind: { type: String, enum: ["xray", "lab", "other"] },
    uploadedAt: { type: String, required: true },
    
    // Step 2.3: Object storage fields
    storageKey: { type: String, index: true },
    mimeType: String,
    fileSize: Number,
    
    // Legacy field (backward compatibility)
    imageUrl: String,
    
    status: { 
      type: String, 
      required: true,
      enum: ["completed", "pending", "failed"],
      default: "pending",
      index: true
    },
    result: {
      diagnosis: String,
      confidence: Number,
      normalConfidence: Number,
      reportArabic: String,
      findings: [String],
      recommendedSpecialty: String,
      severity: { 
        type: String, 
        enum: ["Normal", "Mild", "Moderate", "Critical"],
        index: true
      },
      recommendations: [String],
    },
    typeMismatchWarning: String,
    diagnosisSource: String,
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    reviewedBy: String,
    reviewedByName: String,
    reviewedAt: String,
    /** Optimistic concurrency version. Increments on each diagnosis edit. */
    version: { type: Number, default: 1 },
  },
  { 
    timestamps: true,
    collection: "scans"
  }
);

// Indexes for performance
scanSchema.index({ uploadedAt: -1, id: -1 });
scanSchema.index({ patientId: 1, uploadedAt: -1, id: -1 });
scanSchema.index({ specialty: 1, approvalStatus: 1 });
scanSchema.index({ "result.severity": 1, createdAt: -1 });
scanSchema.index({ status: 1, createdAt: -1 });

export const MedicalScanModel = mongoose.models.MedicalScan || mongoose.model<IMedicalScan>("MedicalScan", scanSchema);

// ==========================================
// Diagnosis Review Model (Step 3B.1)
// ==========================================

export interface IDiagnosisReview extends Document {
  id: string;
  scanId: string;
  patientId: string;
  reviewerId: string;
  reviewerName: string;
  status: "approved" | "rejected" | "additional_information_required";
  result: {
    diagnosis: string;
    confidence: number;
    normalConfidence: number;
    reportArabic: string;
    findings: string[];
    recommendedSpecialty: string;
    severity: "Normal" | "Mild" | "Moderate" | "Critical";
    recommendations: string[];
  };
  medicalObservations?: string;
  doctorNotes?: string;
  additionalTests?: string[];
  prescriptionReference?: string;
  reviewedAt: string;
  createdAt: Date;
  updatedAt: Date;
}

const diagnosisReviewSchema = new Schema<IDiagnosisReview>(
  {
    id: { type: String, required: true, unique: true },
    scanId: { type: String, required: true, index: true },
    patientId: { type: String, required: true, index: true },
    reviewerId: { type: String, required: true, index: true },
    reviewerName: { type: String, required: true },
    status: {
      type: String,
      enum: ["approved", "rejected", "additional_information_required"],
      required: true,
      index: true,
    },
    result: {
      diagnosis: { type: String, required: true },
      confidence: { type: Number, required: true, min: 0, max: 100 },
      normalConfidence: { type: Number, required: true, min: 0, max: 100 },
      reportArabic: { type: String, required: true },
      findings: [String],
      recommendedSpecialty: String,
      severity: { 
        type: String, 
        required: true,
        enum: ["Normal", "Mild", "Moderate", "Critical"] 
      },
      recommendations: [String],
    },
    medicalObservations: String,
    doctorNotes: String,
    additionalTests: [String],
    prescriptionReference: String,
    reviewedAt: { type: String, required: true },
  },
  { 
    timestamps: true,
    collection: "diagnosis_reviews"
  }
);

// Indexes for performance
diagnosisReviewSchema.index({ scanId: 1, reviewedAt: -1 });
diagnosisReviewSchema.index({ patientId: 1, createdAt: -1 });
diagnosisReviewSchema.index({ reviewerId: 1, createdAt: -1 });

export const DiagnosisReviewModel = mongoose.models.DiagnosisReview || mongoose.model<IDiagnosisReview>("DiagnosisReview", diagnosisReviewSchema);

// ==========================================
// Conversation Model
// ==========================================

export interface IMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  recipientDoctorId?: string;
  text: string;
  sentAt: string;
}

export interface IConversation extends Document {
  patientId: string;
  messages: IMessage[];
  readByDoctorAt?: string;
  readByPatientAt?: string;
  createdAt: Date;
  updatedAt: Date;
}

const conversationSchema = new Schema<IConversation>(
  {
    patientId: { type: String, required: true, unique: true, index: true },
    messages: [
      {
        id: { type: String, required: true },
        senderId: { type: String, required: true },
        senderRole: { 
          type: String, 
          required: true,
          enum: ["doctor", "patient"] 
        },
        recipientDoctorId: String,
        text: { type: String, required: true },
        sentAt: { type: String, required: true },
      },
    ],
    readByDoctorAt: String,
    readByPatientAt: String,
  },
  { 
    timestamps: true,
    collection: "conversations"
  }
);

// Index for quick lookups
conversationSchema.index({ patientId: 1 });
conversationSchema.index({ "messages.senderId": 1 });

export const ConversationModel = mongoose.models.Conversation || mongoose.model<IConversation>("Conversation", conversationSchema);

// ==========================================
// Notification Model
// ==========================================

export interface INotification extends Document {
  id: string;
  dedupeKey?: string;
  recipientId: string;
  type: "upload" | "approval" | "verification" | "general" | "message" | "assignment" | "rejection" | "scan_reviewed" | "scan_edited" | "scan_additional_info_required";
  title: string;
  message: string;
  relatedEntity?: string;
  relatedId?: string;
  read: boolean;
  createdAt: string;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    id: { type: String, required: true, unique: true },
    dedupeKey: { type: String, unique: true, sparse: true },
    recipientId: { type: String, required: true, index: true },
    type: { 
      type: String, 
      required: true,
      enum: ["upload", "approval", "verification", "general", "message", "assignment", "rejection", "scan_reviewed", "scan_edited", "scan_additional_info_required"],
      index: true
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedEntity: String,
    relatedId: String,
    read: { type: Boolean, default: false, index: true },
    createdAt: { type: String, required: true },
  },
  { 
    timestamps: true,
    collection: "notifications"
  }
);

// Compound index for efficient unread queries
notificationSchema.index({ recipientId: 1, read: 1, createdAt: -1 });
notificationSchema.index({ recipientId: 1, type: 1 });
notificationSchema.index({ recipientId: 1, createdAt: -1, id: -1 });

export const NotificationModel = mongoose.models.Notification || mongoose.model<INotification>("Notification", notificationSchema);

// ==========================================
// Voice Call Model
// ==========================================

export interface IVoiceCall extends Document {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  audioUrl?: string;
  transcription?: string;
  summary?: string;
  duration?: number; // seconds
  status: "ringing" | "accepted" | "ended" | "missed";
  startedAt?: string;
  endedAt?: string;
  createdAt: Date;
  updatedAt: Date;
}

const callSchema = new Schema<IVoiceCall>(
  {
    id: { type: String, required: true, unique: true },
    patientId: { type: String, required: true, index: true },
    doctorId: { type: String, required: true, index: true },
    date: { type: String, required: true },
    audioUrl: String,
    transcription: String,
    summary: String,
    duration: { type: Number, min: 0 },
    status: {
      type: String,
      enum: ["ringing", "accepted", "ended", "missed"],
      default: "ringing",
      index: true,
    },
    startedAt: String,
    endedAt: String,
  },
  { 
    timestamps: true,
    collection: "calls"
  }
);

// Indexes for performance
callSchema.index({ patientId: 1, date: -1 });
callSchema.index({ doctorId: 1, date: -1 });
callSchema.index({ status: 1, createdAt: -1 });

export const VoiceCallModel = mongoose.models.VoiceCall || mongoose.model<IVoiceCall>("VoiceCall", callSchema);

// ==========================================
// Audit Log Model (Step 1.9)
// ==========================================

export interface IAuditLog extends Document {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: string;
  entity: string;
  entityId: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    id: { type: String, required: true, unique: true },
    actorId: { type: String, required: true, index: true },
    actorName: { type: String, required: true },
    actorRole: { type: String, required: true },
    action: { type: String, required: true, index: true },
    entity: { type: String, required: true, index: true },
    entityId: { type: String, required: true },
    ipAddress: String,
    userAgent: String,
    metadata: Schema.Types.Mixed,
    createdAt: { type: String, required: true, index: true },
  },
  { 
    timestamps: false, // We use our own createdAt
    collection: "audit_logs"
  }
);

// Compound indexes for audit queries
auditLogSchema.index({ actorId: 1, createdAt: -1 });
auditLogSchema.index({ entity: 1, entityId: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });
auditLogSchema.index({ createdAt: -1, id: -1 });

export const AuditLogModel = mongoose.models.AuditLog || mongoose.model<IAuditLog>("AuditLog", auditLogSchema);

// ==========================================
// Specialty Model
// ==========================================

export interface ISpecialty extends Document {
  id: string;
  nameAr: string;
  nameEn: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const specialtySchema = new Schema<ISpecialty>(
  {
    id: { type: String, required: true, unique: true },
    nameAr: { type: String, required: true, unique: true },
    nameEn: { type: String, required: true, unique: true },
    active: { type: Boolean, default: true, index: true },
  },
  { 
    timestamps: true,
    collection: "specialties"
  }
);

specialtySchema.index({ active: 1, nameAr: 1 });

export const SpecialtyModel = mongoose.models.Specialty || mongoose.model<ISpecialty>("Specialty", specialtySchema);

// ==========================================
// Doctor Verification Model
// ==========================================

export interface IDoctorVerification extends Document {
  id: string;
  doctorId: string;
  doctorName: string;
  email: string;
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: Array<{
    name: string;
    category?: "doctorate" | "certification" | "syndicate_card";
    mimeType: string;
    // Step 2.3: Object storage fields (new documents use these)
    storageKey?: string;
    fileSize?: number;
    // Legacy field (kept for backward compatibility during migration)
    dataUrl?: string;
    uploadedAt: string;
  }>;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  reviewerId?: string;
  reviewerName?: string;
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{
    action: "submitted" | "under_review" | "approved" | "rejected" | "more_info";
    adminId?: string;
    adminName?: string;
    note?: string;
    timestamp: string;
  }>;
  createdAt: Date;
}

const doctorVerificationSchema = new Schema<IDoctorVerification>(
  {
    id: { type: String, required: true, unique: true },
    doctorId: { type: String, required: true, index: true },
    doctorName: { type: String, required: true },
    email: { type: String, required: true },
    specialty: { type: String, required: true, index: true },
    specialtyLabel: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    professionalInfo: { type: String, required: true },
    yearsOfExperience: { type: Number, default: 0 },
    documents: [
      {
        name: { type: String, required: true },
        category: { type: String, enum: ["doctorate", "certification", "syndicate_card"] },
        mimeType: { type: String, required: true },
        // Step 2.3: Object storage fields
        storageKey: String,
        fileSize: Number,
        // Legacy field (backward compatibility)
        dataUrl: String,
        uploadedAt: { type: String, required: true },
      },
    ],
    status: {
      type: String,
      enum: ["pending", "under_review", "approved", "rejected", "more_info"],
      default: "pending",
      index: true,
    },
    reviewerId: String,
    reviewerName: String,
    reviewerNote: String,
    rejectionReason: String,
    submittedAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
    decisions: [
      {
        action: {
          type: String,
          enum: ["submitted", "under_review", "approved", "rejected", "more_info"],
          required: true,
        },
        adminId: String,
        adminName: String,
        note: String,
        timestamp: { type: String, required: true },
      },
    ],
  },
  { 
    timestamps: true,
    collection: "doctor_verifications"
  }
);

// Indexes for performance
doctorVerificationSchema.index({ doctorId: 1, createdAt: -1 });
doctorVerificationSchema.index({ status: 1, submittedAt: -1 });
doctorVerificationSchema.index({ specialty: 1, status: 1 });
doctorVerificationSchema.index({ submittedAt: -1, id: -1 });
doctorVerificationSchema.index({ status: 1, submittedAt: -1, id: -1 });

export const DoctorVerificationModel = mongoose.models.DoctorVerification || mongoose.model<IDoctorVerification>("DoctorVerification", doctorVerificationSchema);

// ==========================================
// Consent Model (Step 1.10)
// ==========================================

export interface IConsent extends Document {
  id: string;
  userId: string;
  consentType: "ai_analysis" | "data_processing" | "marketing";
  granted: boolean;
  privacyPolicyVersion: string;
  ipAddress?: string;
  userAgent?: string;
  grantedAt?: string;
  revokedAt?: string;
  createdAt: Date;
  updatedAt: Date;
}

const consentSchema = new Schema<IConsent>(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    consentType: {
      type: String,
      required: true,
      enum: ["ai_analysis", "data_processing", "marketing"],
      index: true,
    },
    granted: { type: Boolean, required: true },
    privacyPolicyVersion: { type: String, required: true },
    ipAddress: String,
    userAgent: String,
    grantedAt: String,
    revokedAt: String,
  },
  { 
    timestamps: true,
    collection: "consents"
  }
);

// Compound index for quick consent checks
consentSchema.index({ userId: 1, consentType: 1, granted: 1 });
consentSchema.index({ userId: 1, createdAt: -1 });

export const ConsentModel = mongoose.models.Consent || mongoose.model<IConsent>("Consent", consentSchema);

// ==========================================
// Refresh Token Model
// ==========================================

export interface IRefreshToken extends Document {
  jti: string;
  userId: string;
  expiresAt: Date;
}

const refreshTokenSchema = new Schema<IRefreshToken>(
  {
    jti: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    expiresAt: { type: Date, required: true },
  },
  { collection: "refresh_tokens" },
);

refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RefreshTokenModel =
  mongoose.models.RefreshToken ||
  mongoose.model<IRefreshToken>("RefreshToken", refreshTokenSchema);

// ==========================================
// Database Connection Helper
// ==========================================

export async function connectDatabase(mongoUri: string, isProduction: boolean, enableDemo: boolean) {
  if (!mongoUri || mongoUri.includes("change-this") || mongoUri.includes(":your_password_")) {
    if (isProduction) {
      throw new Error(
        "MONGODB_URI is required in production. Set MONGODB_URI environment variable with valid connection string."
      );
    }
    console.log("MongoDB disabled (no valid MONGODB_URI), running in demo mode");
    return false;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10_000 });
    console.log("✓ MongoDB connected successfully");
    
    // Create indexes
    await Promise.all([
      UserModel.createIndexes(),
      MedicalScanModel.createIndexes(),
      DiagnosisReviewModel.createIndexes(),
      ConversationModel.createIndexes(),
      NotificationModel.createIndexes(),
      VoiceCallModel.createIndexes(),
      AuditLogModel.createIndexes(),
      SpecialtyModel.createIndexes(),
      DoctorVerificationModel.createIndexes(),
      ConsentModel.createIndexes(),
      RefreshTokenModel.createIndexes(),
    ]);
    console.log("✓ Database indexes created");
    
    return true;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    if (isProduction) {
      throw error;
    }
    return false;
  }
}

// Export all models as a convenient object
export const Models = {
  User: UserModel,
  MedicalScan: MedicalScanModel,
  DiagnosisReview: DiagnosisReviewModel,
  Conversation: ConversationModel,
  Notification: NotificationModel,
  VoiceCall: VoiceCallModel,
  AuditLog: AuditLogModel,
  Specialty: SpecialtyModel,
  DoctorVerification: DoctorVerificationModel,
  Consent: ConsentModel,
  RefreshToken: RefreshTokenModel,
};
