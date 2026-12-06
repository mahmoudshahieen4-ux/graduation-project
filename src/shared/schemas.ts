// T3.10: Input validation schemas with zod
import { z } from "zod";
import { UserRole } from "../types";
import { SPECIALTY_KEYS } from "./specialties";

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email("بريد إلكتروني غير صالح").trim().toLowerCase(),
  password: z.string().min(1, "كلمة المرور مطلوبة"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل").max(100),
  email: z.string().email("بريد إلكتروني غير صالح").trim().toLowerCase(),
  password: z.string().min(10, "كلمة المرور يجب أن تكون 10 أحرف على الأقل"),
  role: z.nativeEnum(UserRole),
  age: z.number().int().positive().optional(),
  gender: z.string().optional(),
  phone: z.string().optional(),
  specialty: z.string().optional(),
  specialtyLabel: z.string().optional(),
});

// Medical data schemas
export const diagnosisReviewSchema = z.object({
  scanId: z.string(),
  medicalObservations: z.string().max(5000).optional(),
  doctorNotes: z.string().max(5000).optional(),
  additionalTests: z.array(z.string().max(500)).max(10).optional(),
  prescriptionReference: z.string().max(1000).optional(),
});

export const scanUploadSchema = z.object({
  patientId: z.string(),
  scanType: z.string(),
  imageUrl: z.string(),
  specialty: z.enum(SPECIALTY_KEYS as [string, ...string[]]),
});

export const chatMessageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "model"]),
      text: z.string().min(1).max(2000),
    })
  ).max(10),
  scanId: z.string().optional(),
});

// Conversation schemas
// Step 1.1: Removed senderId - server derives identity from token only
export const sendMessageSchema = z.object({
  text: z.string().min(1, "الرسالة لا يمكن أن تكون فارغة").max(5000),
  recipientDoctorId: z.string().optional(), // For patient messages
});

// Doctor verification schemas
export const verificationDocumentSchema = z.object({
  name: z.string().min(1).max(200),
  mimeType: z.enum(["application/pdf", "image/jpeg", "image/png"]),
  dataUrl: z.string().regex(/^data:(application\/pdf|image\/(jpeg|png));base64,/),
});

export const doctorVerificationSchema = z.object({
  specialty: z.string().min(1),
  specialtyLabel: z.string().min(1),
  licenseNumber: z.string().min(1).max(100),
  professionalInfo: z.string().max(5000),
  yearsOfExperience: z.number().int().nonnegative(),
  documents: z.array(verificationDocumentSchema).min(1).max(5),
});

// Call schemas - Step 1.6: Replace z.any() with proper WebRTC schemas
export const callInviteSchema = z.object({
  toUserId: z.string().min(1).max(64),
  callType: z.enum(["audio", "video"]),
});

// Step 1.6: Proper SDP schema (Session Description Protocol)
export const callSdpSchema = z.object({
  toUserId: z.string().min(1).max(64),
  sdp: z.object({
    type: z.enum(["offer", "answer", "pranswer", "rollback"]),
    sdp: z.string().min(1).max(50000), // SDP text, limit to prevent abuse
  }),
});

// Step 1.6: Proper ICE candidate schema
export const callCandidateSchema = z.object({
  toUserId: z.string().min(1).max(64),
  candidate: z.object({
    candidate: z.string().max(5000), // ICE candidate string
    sdpMid: z.string().max(100).nullable().optional(),
    sdpMLineIndex: z.number().int().nonnegative().nullable().optional(),
    usernameFragment: z.string().max(256).nullable().optional(),
  }),
});

// Step 1.6: Call rejection schema
export const callRejectSchema = z.object({
  toUserId: z.string().min(1).max(64),
});

// Step 1.6: Call end schema
export const callEndSchema = z.object({
  toUserId: z.string().min(1).max(64),
});

// Step 1.6: Call accept schema
export const callAcceptSchema = z.object({
  toUserId: z.string().min(1).max(64),
});

// Type exports
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type DiagnosisReviewInput = z.infer<typeof diagnosisReviewSchema>;
export type ScanUploadInput = z.infer<typeof scanUploadSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type DoctorVerificationInput = z.infer<typeof doctorVerificationSchema>;
