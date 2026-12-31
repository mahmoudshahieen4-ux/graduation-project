import express from "express";
import path from "path";
import http from "http";
import dotenv from "dotenv";
import fs from "fs";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Server as SocketIOServer } from "socket.io";
import { GoogleGenAI } from "@google/genai";
import { SignJWT, jwtVerify } from "jose";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import cors from "cors"; // Step 1.5: Explicit CORS middleware
import cookieParser from "cookie-parser"; // Step 1.4: Cookie parser for httpOnly cookies
import pino from "pino";
import {
  User,
  UserRole,
  MedicalScan,
  ScanType,
  ScanStatus,
  Severity,
  DashboardStats,
  ChatMessage,
  VoiceCallRecord,
  DiagnosticResult,
  DiagnosisReview,
} from "./src/types";
import { canAccessCall, canAccessPatient } from "./src/security/access-control";
import { attachDiagnosisReviews } from "./src/security/diagnosis-review";
import {
  resolveDemoEnabled,
  resolveJwtSecret,
} from "./src/security/auth-config";
import { createRefreshTokenStore } from "./src/lib/refresh-token-store";
import { parseGeminiAnalysis } from "./src/security/gemini-analysis";
import {
  getGeminiFailureDetails,
  resolveGeminiModel,
} from "./src/security/gemini-errors";
import { registerPatientRecordRoutes } from "./routes/patientRecords";
import { matchesSpecialty, SPECIALTY_KEYS } from "./src/shared/specialties";
import {
  validateImageUpload,
  validateDocumentUpload,
  validateAudioUpload,
} from "./src/security/file-validation";
// Step 2.3: Object storage service
import { 
  initializeStorage, 
  createStorageAdapterFromEnv,
  getStorage, 
  generateStorageKey, 
  getExtensionFromMimeType, 
  parseDataUrl as parseStoredDataUrl
} from "./src/storage";
import {
  sendMessageSchema,
  callInviteSchema,
  callSdpSchema,
  callCandidateSchema,
  callRejectSchema,
  callEndSchema,
  callAcceptSchema,
} from "./src/shared/schemas"; // Step 1.1 & 1.6: Import validation schemas
import {
  callEventLimiter,
  notificationEventLimiter,
  checkRateLimit,
  validateCallEvent,
  cleanupSocket,
} from "./src/socket-handlers"; // Step 1.6: Socket.IO rate limiting and validation helpers

dotenv.config({ quiet: true, override: false });

const NODE_ENV = process.env.NODE_ENV || "development";
const IS_PRODUCTION = NODE_ENV === "production";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = resolveGeminiModel(process.env.GEMINI_MODEL);
const MONGODB_URI = process.env.MONGODB_URI || "";
const JWT_SECRET = resolveJwtSecret(process.env.JWT_SECRET, IS_PRODUCTION);
const configuredSameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
if (!["lax", "strict", "none"].includes(configuredSameSite)) {
  throw new Error("COOKIE_SAME_SITE must be lax, strict, or none.");
}
const COOKIE_SAME_SITE = configuredSameSite as express.CookieOptions["sameSite"];
// Step 1.7: Demo mode automatically disabled in production via resolveDemoEnabled()
// Returns false when IS_PRODUCTION is true, regardless of ENABLE_DEMO env var
const ENABLE_DEMO = resolveDemoEnabled(process.env.ENABLE_DEMO, IS_PRODUCTION);
// Step 1.10: Privacy policy version for consent tracking
const PRIVACY_POLICY_VERSION = "1.0.0";
// T3.2: CORS whitelist - defaults to localhost for development
const configuredAllowedOrigins = process.env.ALLOWED_ORIGINS
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
if (IS_PRODUCTION && !configuredAllowedOrigins?.length) {
  throw new Error("ALLOWED_ORIGINS must contain the production frontend origin.");
}
const ALLOWED_ORIGINS =
  configuredAllowedOrigins || [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5000",
    "http://127.0.0.1:5000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ];
const ALLOWED_ORIGIN_SET = new Set(
  ALLOWED_ORIGINS.map((origin) => origin.replace(/\/$/, "")),
);
function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/\/$/, "");
}
function isAllowedOrigin(origin: string): boolean {
  const normalizedOrigin = normalizeOrigin(origin);
  if (ALLOWED_ORIGIN_SET.has(normalizedOrigin)) return true;
  if (IS_PRODUCTION) return false;

  try {
    const url = new URL(normalizedOrigin);
    return (
      ["localhost", "127.0.0.1", "::1"].includes(url.hostname) &&
      ["http:", "https:"].includes(url.protocol)
    );
  } catch {
    return false;
  }
}
function isSameOriginRequest(req: express.Request): boolean {
  const origin = req.get("Origin");
  if (!origin) return true;
  const host = req.get("Host");
  if (!host) return false;
  try {
    const originUrl = new URL(normalizeOrigin(origin));
    const protocol = req.protocol === "https" ? "https:" : "http:";
    return originUrl.protocol === protocol && originUrl.host === host;
  } catch {
    return false;
  }
}
if (
  IS_PRODUCTION &&
  ALLOWED_ORIGINS.some((origin) => new URL(origin).protocol !== "https:")
) {
  throw new Error("Production ALLOWED_ORIGINS entries must use HTTPS.");
}
const DEMO_USER_IDS = new Set(["doc-1", "pat-1", "pat-2", "pat-3", "admin-1"]);
const DEMO_ACCOUNT_EMAILS = new Set([
  "doctor@medical.ai",
  "patient@medical.ai",
  "sarah@medical.ai",
  "ali@medical.ai",
  "admin@medical.ai",
]);

// Validate production secrets - warn if using placeholders
if (GEMINI_API_KEY === "MY_GEMINI_API_KEY" || GEMINI_API_KEY.length < 20) {
  console.warn(
    "⚠️ GEMINI_API_KEY is using a placeholder or is too short. Set it in .env for real functionality.",
  );
}
if (
  MONGODB_URI.includes("change-this") ||
  MONGODB_URI.includes(":your_password_")
) {
  console.warn(
    "⚠️ MONGODB_URI uses placeholder values. Update with real credentials for MongoDB connectivity.",
  );
}

// ==========================================
// ID Generation Utility
// ==========================================

function newId(prefix: string): string {
  const timestamp = Date.now();
  const random = crypto.randomBytes(4).toString("hex");
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * T2.3: Inject signed URLs into scans for client consumption
 * Scans with storageKey get a temporary signed URL in the imageUrl field
 * Legacy scans with imageUrl (base64) are returned as-is
 */
async function injectScanUrls(scan: any): Promise<any> {
  if (!scan) return scan;
  
  if (scan.storageKey) {
    const storage = getStorage();
    const signedUrl = await storage.getSignedUrl(scan.storageKey, 3600);
    return { ...scan, imageUrl: signedUrl };
  }
  
  // Legacy scan with base64 imageUrl - return as-is
  return scan;
}

async function injectScanUrlsArray(scans: any[]): Promise<any[]> {
  return Promise.all(scans.map((scan) => injectScanUrls(scan)));
}

// ==========================================
// MongoDB Connection and Models (Step 2.2)
// ==========================================

// Import comprehensive Mongoose models with proper schemas and indexes
// Step 2.2: Cast to any for compatibility with existing untyped code
import {
  UserModel as UserModelTyped,
  MedicalScanModel as MedicalScanModelTyped,
  DiagnosisReviewModel as DiagnosisReviewModelTyped,
  ConversationModel as ConversationModelTyped,
  NotificationModel as NotificationModelTyped,
  VoiceCallModel as VoiceCallModelTyped,
  AuditLogModel as AuditLogModelTyped,
  SpecialtyModel as SpecialtyModelTyped,
  DoctorVerificationModel as DoctorVerificationModelTyped,
  ConsentModel as ConsentModelTyped,
  RefreshTokenModel,
  connectDatabase as connectDB,
} from "./src/models/index";

// Cast to any for compatibility with existing code (will be properly typed in Step 2.2 migration)
const UserModel: any = UserModelTyped;
const MedicalScanModel: any = MedicalScanModelTyped;
const DiagnosisReviewModel: any = DiagnosisReviewModelTyped;
const ConversationModel: any = ConversationModelTyped;
const NotificationModel: any = NotificationModelTyped;
const VoiceCallModel: any = VoiceCallModelTyped;
const AuditLogModel: any = AuditLogModelTyped;
const SpecialtyModel: any = SpecialtyModelTyped;
const DoctorVerificationModel: any = DoctorVerificationModelTyped;
const ConsentModel: any = ConsentModelTyped;

// ==========================================
// Express app setup
// ==========================================
const app = express();

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "*.password",
      "*.passwordHash",
      "*.token",
      "*.refreshToken",
      "*.accessToken",
      "*.imageUrl",
      "*.audioData",
      "*.geminiApiKey",
    ],
    censor: "[REDACTED]",
  },
});

const requestMetrics = {
  requests: 0,
  status2xx: 0,
  status3xx: 0,
  status4xx: 0,
  status5xx: 0,
  startedAt: Date.now(),
};

initializeStorage(createStorageAdapterFromEnv(process.env, IS_PRODUCTION));

// T3.2: Trust proxy for rate limiting behind reverse proxy
app.set("trust proxy", 1);

const httpServer = http.createServer(app);

// T3.2: Secure Socket.IO CORS
// T3.9: Socket.IO hardening - size limits and rate limiting
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: (origin, callback) => {
      callback(null, !origin || isAllowedOrigin(origin));
    },
    credentials: true,
  },
  maxHttpBufferSize: 1024 * 1024, // T3.9: 1MB max per message
  pingTimeout: 60000,
  pingInterval: 25000,
});
// Step 1.6: Import rate limiters from socket-handlers module

io.use(async (socket, next) => {
  // Step 1.4: Extract token from cookies
  const cookieHeader = socket.handshake.headers.cookie;
  let token: string | null = null;

  if (cookieHeader) {
    const cookies = cookieHeader.split(";").reduce(
      (acc, cookie) => {
        const [key, value] = cookie.trim().split("=");
        acc[key] = value;
        return acc;
      },
      {} as Record<string, string>,
    );
    token = cookies["access_token"] || null;
  }

  // Fallback to auth token for backward compatibility during migration
  if (!token && socket.handshake.auth?.token) {
    token = socket.handshake.auth.token;
  }

  const payload = typeof token === "string" ? await verifyToken(token) : null;
  if (!payload) return next(new Error("Authentication required."));

  try {
    const user = await findUserById(payload.sub);
    if (!user) return next(new Error("Invalid user."));
    socket.data.userId = user.id;
    socket.data.userRole = user.role;
    socket.data.userName = user.name;
    socket.data.authExpiresAt = payload.exp;
    await socket.join(user.id);
    next();
  } catch (error) {
    console.error("Socket authentication failed.", error);
    next(new Error("Authentication failed."));
  }
});
const ENV_PORT = process.env.PORT ? Number(process.env.PORT) : undefined;
const CLI_PORT_INDEX = process.argv.indexOf("--port");
const CLI_PORT =
  CLI_PORT_INDEX !== -1 ? Number(process.argv[CLI_PORT_INDEX + 1]) : undefined;
const PORT = ENV_PORT || CLI_PORT || 3000;

function getStorageCspOrigins(): string[] {
  const endpoint = process.env.S3_ENDPOINT?.trim();
  if (endpoint) {
    try {
      return [new URL(endpoint).origin];
    } catch {
      throw new Error("S3_ENDPOINT must be an absolute URL.");
    }
  }

  const bucket = process.env.S3_BUCKET_NAME?.trim();
  if (!bucket) return [];
  const region = process.env.S3_REGION?.trim() ||
    process.env.AWS_REGION?.trim() ||
    "us-east-1";
  return [`https://${bucket}.s3.${region}.amazonaws.com`];
}

function getWebSocketCspOrigins(): string[] {
  const origins = ALLOWED_ORIGINS.map((origin) => {
    const url = new URL(origin);
    if (url.protocol === "https:") return `wss://${url.host}`;
    if (url.protocol === "http:") return `ws://${url.host}`;
    throw new Error("ALLOWED_ORIGINS entries must use HTTP or HTTPS.");
  });
  if (!IS_PRODUCTION) {
    origins.push("ws://localhost:*", "ws://127.0.0.1:*");
  }
  return [...new Set(origins)];
}

const storageCspOrigins = getStorageCspOrigins();
const webSocketCspOrigins = getWebSocketCspOrigins();

// T3.2: Security headers with helmet
// Step 1.5: Security headers with strict CSP
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"], // Tailwind requires inline styles
        imgSrc: ["'self'", "data:", "blob:", ...storageCspOrigins],
        connectSrc: ["'self'", ...webSocketCspOrigins],
        fontSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'", "blob:", ...storageCspOrigins],
        frameSrc: ["'none'"], // No iframes
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: IS_PRODUCTION ? [] : null, // Force HTTPS in production
      },
    },
    crossOriginEmbedderPolicy: false, // Allow external images
    crossOriginResourcePolicy: { policy: "same-site" },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true,
    },
    noSniff: true, // X-Content-Type-Options: nosniff
    frameguard: { action: "deny" }, // X-Frame-Options: DENY
    xssFilter: true, // Legacy XSS protection
  }),
);

// Step 1.5: Explicit CORS middleware with allow-list
app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || isAllowedOrigin(origin));
    },
    credentials: true, // Allow cookies
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Length", "Content-Type"],
    maxAge: 86400, // 24 hours preflight cache
  }),
);

app.use("/api", (req, res, next) => {
  const origin = req.get("Origin");
  if (
    !origin ||
    ["GET", "HEAD", "OPTIONS"].includes(req.method) ||
    isAllowedOrigin(origin) ||
    isSameOriginRequest(req)
  ) {
    return next();
  }
  return res.status(403).json({ error: "مصدر الطلب غير مسموح به." });
});

// T3.2: Compression
app.use(compression());

// Step 1.4: Cookie parser middleware
app.use(cookieParser());

app.use((req, res, next) => {
  const startedAt = process.hrtime.bigint();
  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
    requestMetrics.requests++;
    if (res.statusCode >= 500) requestMetrics.status5xx++;
    else if (res.statusCode >= 400) requestMetrics.status4xx++;
    else if (res.statusCode >= 300) requestMetrics.status3xx++;
    else if (res.statusCode >= 200) requestMetrics.status2xx++;

    logger.info({
      event: "http_request_completed",
      method: req.method,
      statusCode: res.statusCode,
      durationMs: Math.round(durationMs * 100) / 100,
    });
  });
  next();
});

// Step 1.5: Body size limits - reduced from 50mb to reasonable limits
// Most JSON requests should be small; only scan uploads need larger limits
app.use(express.json({ limit: "10mb" })); // Most API requests
app.use(
  express.urlencoded({ limit: "10mb", extended: true, parameterLimit: 10000 }),
);

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
console.log(`Gemini model configured: ${GEMINI_MODEL}`);
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
  });
  console.log("Gemini AI client successfully initialized server-side.");
} else {
  console.log(
    "Gemini API key is not set or using placeholder. Running in demonstration/simulation mode.",
  );
}

// ==========================================
// IN-MEMORY CLINICAL DATA STORE (Preloaded)
// ==========================================

const voiceCalls: VoiceCallRecord[] = [];
const diagnosisReviews: DiagnosisReview[] = [];

const defaultSpecialties = [
  ["cardiology", "طب القلب", "Cardiology"],
  ["neurology", "طب الأعصاب", "Neurology"],
  ["dermatology", "طب الجلدية", "Dermatology"],
  ["pediatrics", "طب الأطفال", "Pediatrics"],
  ["orthopedics", "طب العظام", "Orthopedics"],
  ["ophthalmology", "طب العيون", "Ophthalmology"],
  ["internal-medicine", "الباطنة العامة", "Internal Medicine"],
  ["general-surgery", "الجراحة العامة", "General Surgery"],
  ["psychiatry", "الطب النفسي", "Psychiatry"],
  ["dentistry", "طب الأسنان", "Dentistry"],
  ["ent", "الأنف والأذن والحنجرة", "ENT"],
  ["urology", "المسالك البولية", "Urology"],
  ["gynecology", "النساء والتوليد", "Gynecology and Obstetrics"],
  ["oncology", "الأورام", "Oncology"],
  ["endocrinology", "الغدد الصماء", "Endocrinology"],
  ["gastroenterology", "الجهاز الهضمي", "Gastroenterology"],
  ["pulmonology", "الصدر والجهاز التنفسي", "Pulmonology"],
  ["nephrology", "الكلى", "Nephrology"],
  ["radiology", "الأشعة", "Radiology"],
  ["emergency", "الطوارئ", "Emergency Medicine"],
  ["family-medicine", "طب الأسرة", "Family Medicine"],
  ["infectious-diseases", "الأمراض المعدية", "Infectious Diseases"],
  ["rheumatology", "الروماتيزم", "Rheumatology"],
  ["hematology", "أمراض الدم", "Hematology"],
].map(([id, nameAr, nameEn]) => ({
  id,
  nameAr,
  nameEn,
  active: true,
})) as Array<{ id: string; nameAr: string; nameEn: string; active: boolean }>;

let specialties = [...defaultSpecialties];
let notifications: any[] = [];
let auditLogs: any[] = [];
let doctorVerifications: any[] = [];
// Step 1.10: Consent records for privacy compliance
let consents: any[] = [];

const specialtyKeyByLabel: Record<string, string> = {
  "القلب والأوعية الدموية": "cardiology",
  "الصدر والرئة": "pulmonology",
  العظام: "orthopedics",
  "المخ والأعصاب": "neurology",
  الجلدية: "dermatology",
  الأشعة: "radiology",
  العيون: "ophthalmology",
  "الجهاز الهضمي": "gastroenterology",
  "الباطنة العامة": "general",
  "طب الرئة": "pulmonology",
  "جراحة العظام والمفاصل": "orthopedics",
  "طب القلب": "cardiology",
};

// Fictional, pre-approved doctors make the local graduation demo feel populated.
// These records are only added to the non-production in-memory seed.
const demoDoctorProfiles: Array<{ name: string; specialty: string; specialtyLabel: string }> = [
  { name: "د. منى عبدالسلام", specialty: "cardiology", specialtyLabel: "أمراض القلب" },
  { name: "د. شريف منصور", specialty: "cardiology", specialtyLabel: "أمراض القلب" },
  { name: "د. ياسمين فؤاد", specialty: "neurology", specialtyLabel: "الأمراض العصبية" },
  { name: "د. حسام الدين علي", specialty: "neurology", specialtyLabel: "الأمراض العصبية" },
  { name: "د. ندى يوسف", specialty: "dermatology", specialtyLabel: "الأمراض الجلدية" },
  { name: "د. كريم عادل", specialty: "dermatology", specialtyLabel: "الأمراض الجلدية" },
  { name: "د. هبة محمود", specialty: "pediatrics", specialtyLabel: "طب الأطفال" },
  { name: "د. أحمد صبري", specialty: "pediatrics", specialtyLabel: "طب الأطفال" },
  { name: "د. مصطفى سامح", specialty: "orthopedics", specialtyLabel: "جراحة العظام" },
  { name: "د. رانيا كمال", specialty: "orthopedics", specialtyLabel: "جراحة العظام" },
  { name: "د. نهى إبراهيم", specialty: "radiology", specialtyLabel: "الأشعة" },
  { name: "د. عمرو جلال", specialty: "radiology", specialtyLabel: "الأشعة" },
  { name: "د. إسلام ناصر", specialty: "oncology", specialtyLabel: "الأورام" },
  { name: "د. مريم حمدي", specialty: "oncology", specialtyLabel: "الأورام" },
  { name: "د. سارة كمال", specialty: "gastroenterology", specialtyLabel: "الجهاز الهضمي" },
  { name: "د. وائل فتحي", specialty: "gastroenterology", specialtyLabel: "الجهاز الهضمي" },
  { name: "د. فادي عاطف", specialty: "nephrology", specialtyLabel: "أمراض الكلى" },
  { name: "د. منال سمير", specialty: "nephrology", specialtyLabel: "أمراض الكلى" },
  { name: "د. أحمد إبراهيم", specialty: "pulmonology", specialtyLabel: "أمراض الصدر والرئة" },
  { name: "د. شيماء خالد", specialty: "pulmonology", specialtyLabel: "أمراض الصدر والرئة" },
  { name: "د. تامر سعيد", specialty: "endocrinology", specialtyLabel: "الغدد الصماء والسكري" },
  { name: "د. إيمان رجب", specialty: "endocrinology", specialtyLabel: "الغدد الصماء والسكري" },
  { name: "د. خالد نبيل", specialty: "hematology", specialtyLabel: "أمراض الدم" },
  { name: "د. مي عادل", specialty: "hematology", specialtyLabel: "أمراض الدم" },
  { name: "د. شادي فوزي", specialty: "rheumatology", specialtyLabel: "الروماتيزم والمفاصل" },
  { name: "د. ريهام أشرف", specialty: "rheumatology", specialtyLabel: "الروماتيزم والمفاصل" },
  { name: "د. خالد مصطفى", specialty: "urology", specialtyLabel: "المسالك البولية" },
  { name: "د. نجلاء رامي", specialty: "urology", specialtyLabel: "المسالك البولية" },
  { name: "د. آية طارق", specialty: "general", specialtyLabel: "طب عام" },
  { name: "د. محمود رأفت", specialty: "general", specialtyLabel: "طب عام" },
  { name: "د. رشا شوقي", specialty: "ophthalmology", specialtyLabel: "طب وجراحة العيون" },
  { name: "د. أحمد زكي", specialty: "ophthalmology", specialtyLabel: "طب وجراحة العيون" },
  { name: "د. علا السيد", specialty: "internal-medicine", specialtyLabel: "الباطنة العامة" },
  { name: "د. حسني فؤاد", specialty: "internal-medicine", specialtyLabel: "الباطنة العامة" },
  { name: "د. وليد حمدان", specialty: "general-surgery", specialtyLabel: "الجراحة العامة" },
  { name: "د. داليا شريف", specialty: "general-surgery", specialtyLabel: "الجراحة العامة" },
  { name: "د. منى أشرف", specialty: "psychiatry", specialtyLabel: "الطب النفسي" },
  { name: "د. أحمد سليم", specialty: "psychiatry", specialtyLabel: "الطب النفسي" },
  { name: "د. سيف طارق", specialty: "dentistry", specialtyLabel: "طب الأسنان" },
  { name: "د. نانسي مجدي", specialty: "dentistry", specialtyLabel: "طب الأسنان" },
  { name: "د. مينا عاطف", specialty: "ent", specialtyLabel: "الأنف والأذن والحنجرة" },
  { name: "د. رانيا أسامة", specialty: "ent", specialtyLabel: "الأنف والأذن والحنجرة" },
  { name: "د. مروة جمال", specialty: "gynecology", specialtyLabel: "النساء والتوليد" },
  { name: "د. باسم فريد", specialty: "gynecology", specialtyLabel: "النساء والتوليد" },
  { name: "د. نادر أمين", specialty: "emergency", specialtyLabel: "طب الطوارئ" },
  { name: "د. إسراء حاتم", specialty: "emergency", specialtyLabel: "طب الطوارئ" },
  { name: "د. شريف عطية", specialty: "family-medicine", specialtyLabel: "طب الأسرة" },
  { name: "د. سلمى يحيى", specialty: "family-medicine", specialtyLabel: "طب الأسرة" },
  { name: "د. فاطمة سيد", specialty: "infectious-diseases", specialtyLabel: "الأمراض المعدية" },
  { name: "د. أشرف عبدالعزيز", specialty: "infectious-diseases", specialtyLabel: "الأمراض المعدية" },
];
const demoDoctors = demoDoctorProfiles.map((doctor, index) => ({
  id: `demo-doc-${String(index + 1).padStart(2, "0")}`,
  email: `doctor${String(index + 1).padStart(2, "0")}@demo.test`,
  name: doctor.name,
  role: UserRole.DOCTOR,
  specialty: doctor.specialty,
  specialtyLabel: doctor.specialtyLabel,
  verificationStatus: "approved" as const,
  reviewedBy: "admin-1",
  reviewedByName: "م. كريم مصطفى",
  reviewedAt: "2026-01-10T10:00:00.000Z",
  approvedAt: "2026-01-10T10:00:00.000Z",
  phone: `010${String(10000000 + index).slice(-8)}`,
  qualifications: "دكتوراه في التخصص الطبي",
  certifications: ["شهادة تخصص مهني", "عضوية نقابة الأطباء"],
  avatarUrl: `/avatars/doctor-${(index % 6) + 1}.svg`,
}));

const users: User[] = IS_PRODUCTION
  ? []
  : [
      {
        id: "doc-1",
        email: "doctor@medical.ai",
        name: "د. أحمد إبراهيم",
        role: UserRole.DOCTOR,
        avatarUrl: "/avatars/doctor-1.svg",
        specialty: "أخصائي أمراض الصدر والرئة",
        verificationStatus: "approved",
        reviewedBy: "admin-1",
        reviewedByName: "م. كريم مصطفى",
        reviewedAt: "2026-01-10T10:00:00.000Z",
        approvedAt: "2026-01-10T10:00:00.000Z",
        phone: "01002345678",
      },
      ...demoDoctors,
      {
        id: "pat-1",
        email: "patient@medical.ai",
        name: "محمود شاهين",
        role: UserRole.PATIENT,
        avatarUrl: "/avatars/patient-1.svg",
        age: 24,
        gender: "ذكر",
        phone: "01223456789",
        assignedDoctorIds: ["demo-doc-03", "demo-doc-19"],
      },
      {
        id: "pat-2",
        email: "sarah@medical.ai",
        name: "سارة أحمد",
        role: UserRole.PATIENT,
        avatarUrl: "/avatars/patient-2.svg",
        age: 35,
        gender: "أنثى",
        phone: "01119876543",
        assignedDoctorIds: ["demo-doc-41", "demo-doc-01"],
      },
      {
        id: "pat-3",
        email: "ali@medical.ai",
        name: "علي رضا",
        role: UserRole.PATIENT,
        avatarUrl: "/avatars/patient-3.svg",
        age: 62,
        gender: "ذكر",
        phone: "01554321098",
        assignedDoctorIds: ["demo-doc-20", "demo-doc-02"],
      },
      {
        id: "admin-1",
        email: "admin@medical.ai",
        name: "م. كريم مصطفى",
        role: UserRole.ADMIN,
        avatarUrl: "/avatars/patient-4.svg",
      },
    ];

const scans: MedicalScan[] = IS_PRODUCTION
  ? []
  : [
      {
        id: "scan-101",
        isDemoResult: true,
        patientId: "pat-3",
        patientName: "علي رضا",
        patientAge: 62,
        patientGender: "ذكر",
        doctorName: "د. أحمد إبراهيم",
        scanType: ScanType.XRAY,
        uploadedAt: new Date(Date.now() - 3600000 * 48).toISOString(),
        status: ScanStatus.COMPLETED,
        imageUrl: "/demo-scan.svg",
        result: {
          diagnosis: "التهاب رئوي حاد (Pneumonia)",
          confidence: 97,
          normalConfidence: 3,
          reportArabic:
            "يوجد اشتباه كبير بالتهاب رئوي حاد يغطي الفص السفلي من الرئة اليمنى مع زيادة واضحة في كثافة الأنسجة الرئوية (Infiltration). يوصى ببدء العلاج بالمضادات الحيوية المناسبة فوراً تحت إشراف الطبيب الرئيسي.",
          findings: [
            "تكثف رئوي واضح في الفص السفلي الأيمن.",
            "ارتشاح بكتيري طفيف في الأنسجة المحيطة.",
            "تضخم خفيف في اللمفاويات الهلالية.",
          ],
          recommendedSpecialty: "أخصائي أمراض الصدر والرئة",
          severity: Severity.CRITICAL,
          recommendations: [
            "سرعة التوجه لأخصائي الصدر لبدء بروتوكول العلاج.",
            "عمل عينة بصاق لمعرفة نوع الميكروب.",
            "الراحة التامة واستخدام موسعات الشعب الهوائية ومخفضات الحرارة.",
          ],
        },
      },
      {
        id: "scan-102",
        isDemoResult: true,
        patientId: "pat-1",
        patientName: "محمود شاهين",
        patientAge: 24,
        patientGender: "ذكر",
        doctorName: "د. أحمد إبراهيم",
        scanType: ScanType.MRI,
        uploadedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        status: ScanStatus.COMPLETED,
        imageUrl: "/scan-mri.svg",
        result: {
          diagnosis: "ورم حميد طفيف في الفص الصدغي الأيسر (Mild Meningioma)",
          confidence: 89,
          normalConfidence: 11,
          reportArabic:
            "أظهرت أشعة الرنين المغناطيسي وجود كتلة صغيرة متمايزة ومحددة بدقة في المنطقة الجانبية الصدغية اليسرى، ترجح بشكل كبير ورم سحائي حميد (Meningioma) صغير الحجم.",
          findings: [
            "وجود آفة كتلية صلبة دائرية بطول 1.2 سم.",
            "عدم وجود ارتشاح دماغي محيط بالكتلة.",
            "ضغط ضئيل جداً على البطين الجانبي الأيسر.",
          ],
          recommendedSpecialty: "أخصائي جراحة المخ والأعصاب",
          severity: Severity.MODERATE,
          recommendations: [
            "متابعة دورية بأشعة الرنين كل 6 أشهر لرصد حجم الكتلة.",
            "استشارة طبيب المخ والأعصاب لفحص المنعكسات الحيوية.",
            "عدم القلق والتوتر فالحالة مستقرة تماماً وحميدة.",
          ],
        },
      },
      {
        id: "scan-103",
        isDemoResult: true,
        patientId: "pat-2",
        patientName: "سارة أحمد",
        patientAge: 35,
        patientGender: "أنثى",
        doctorName: "د. أحمد إبراهيم",
        scanType: ScanType.CT,
        uploadedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
        status: ScanStatus.COMPLETED,
        imageUrl: "/scan-ct.svg",
        result: {
          diagnosis: "التهاب حاد في الجيوب الأنفية (Acute Sinusitis)",
          confidence: 94,
          normalConfidence: 6,
          reportArabic:
            "توضح لقطات الأشعة المقطعية انسداداً شبه كامل في الجيب الأنفي الجبهي الأيسر مع سماكة واضحة في الغشاء المخاطي المبطن وتجمع بسيط للسوائل.",
          findings: [
            "سماكة جدار المخاط في التجويف الجبهي الأيسر.",
            "تراكم سوائل منخفض الكثافة داخل الجيب الأنفي.",
            "تضخم طفيف في الرفوف الأنفية.",
          ],
          recommendedSpecialty: "تخصص أنف وأذن وحنجرة",
          severity: Severity.MILD,
          recommendations: [
            "استخدام غسول أنفي بانتظام لتصريف السوائل.",
            "مضاد حيوي ومضاد للاحتقان مناسب بوصفة طبية.",
            "تجنب التعرض للأتربة والروائح النفاذة.",
          ],
        },
      },
      {
        id: "scan-104",
        isDemoResult: true,
        patientId: "pat-1",
        patientName: "محمود شاهين",
        patientAge: 24,
        patientGender: "ذكر",
        doctorName: "د. أحمد إبراهيم",
        scanType: ScanType.XRAY,
        uploadedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        status: ScanStatus.COMPLETED,
        imageUrl: "/demo-scan.svg",
        result: {
          diagnosis: "رئتان سليمتان تماماً",
          confidence: 98,
          normalConfidence: 98,
          reportArabic:
            "أشعة الصدر بالأشعة السينية تقع تماماً في النطاق الطبيعي. مجال الرئة ممتد ومهوى بالكامل.",
          findings: [
            "حقول رئوية نظيفة وخالية من أي تكثف أو ارتشاح.",
            "حجم القلب والوعاء الدموي الرئيسي سليم وضمن المعدل الطبيعي.",
            "سلامة واضحة للحجاب الحاجز والزوايا الضلعية البلورية.",
          ],
          recommendedSpecialty: "لا يوجد (سليم تماماً)",
          severity: Severity.NORMAL,
          recommendations: [
            "الاستمرار في ممارسة نمط حياة صحي والرياضة بانتظام.",
            "تجنب التدخين بجميع أنواعه للمحافظة على سلامة الرئتين.",
            "شرب كميات كافية من المياه يومياً.",
          ],
        },
      },
    ];

// ==========================================
// Data persistence, JWT, and authorization
// ==========================================

const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "users.json");
const scansFile = path.join(dataDir, "scans.json");
const callsFile = path.join(dataDir, "calls.json");
const diagnosisReviewsFile = path.join(dataDir, "diagnosis-reviews.json");
const notificationsFile = path.join(dataDir, "notifications.json");
const auditLogsFile = path.join(dataDir, "audit-logs.json");
const doctorVerificationsFile = path.join(dataDir, "doctor-verifications.json");

function persistJson(filePath: string, value: unknown) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

if (ENABLE_DEMO) {
  for (const user of users as any[]) {
    if (!user.passwordHash) {
      user.passwordHash = bcrypt.hashSync("123456", 10);
    }
  }
}
try {
  if (fs.existsSync(usersFile)) {
    const storedUsers = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    if (Array.isArray(storedUsers)) {
      for (const storedUser of storedUsers) {
        const existing = users.find((u) => u.id === storedUser.id);
        if (existing) {
          Object.assign(existing as any, storedUser);
        } else {
          users.push(storedUser);
        }
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف المستخدمين:", error);
}
for (const user of users as any[]) {
  if (user.role !== UserRole.DOCTOR) continue;
  if (!IS_PRODUCTION && user.id === "doc-1") {
    user.verificationStatus = "approved";
    user.reviewedBy = "admin-1";
    user.reviewedByName = "م. كريم مصطفى";
    user.reviewedAt = "2026-01-10T10:00:00.000Z";
    user.approvedAt = "2026-01-10T10:00:00.000Z";
  }
  const hasApprovalEvidence =
    typeof user.reviewedBy === "string" &&
    !!user.reviewedBy.trim() &&
    typeof user.approvedAt === "string" &&
    !Number.isNaN(Date.parse(user.approvedAt));
  if (user.verificationStatus === "verified" && hasApprovalEvidence) {
    user.verificationStatus = "approved";
  } else if (
    !user.verificationStatus ||
    user.verificationStatus === "verified" ||
    (user.verificationStatus === "approved" && !hasApprovalEvidence)
  ) {
    user.verificationStatus = "pending";
  }
}
persistJson(usersFile, users);
try {
  if (fs.existsSync(scansFile)) {
    const storedScans = JSON.parse(fs.readFileSync(scansFile, "utf8"));
    if (Array.isArray(storedScans)) {
      for (const storedScan of storedScans) {
        if (!scans.some((scan) => scan.id === storedScan.id))
          scans.push(storedScan);
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف الفحوصات:", error);
}
persistJson(scansFile, scans);
try {
  if (fs.existsSync(callsFile)) {
    const storedCalls = JSON.parse(fs.readFileSync(callsFile, "utf8"));
    if (Array.isArray(storedCalls)) {
      for (const storedCall of storedCalls) {
        if (!voiceCalls.some((call) => call.id === storedCall.id))
          voiceCalls.push(storedCall);
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف المكالمات:", error);
}
try {
  if (fs.existsSync(notificationsFile)) {
    const storedNotifications = JSON.parse(
      fs.readFileSync(notificationsFile, "utf8"),
    );
    if (Array.isArray(storedNotifications)) notifications = storedNotifications;
  }
} catch (error) {
  console.error("تعذر قراءة ملف الإشعارات:", error);
}
try {
  if (fs.existsSync(auditLogsFile)) {
    const storedAuditLogs = JSON.parse(fs.readFileSync(auditLogsFile, "utf8"));
    if (Array.isArray(storedAuditLogs)) auditLogs = storedAuditLogs;
  }
} catch (error) {
  console.error("تعذر قراءة سجل التدقيق:", error);
}
try {
  if (fs.existsSync(doctorVerificationsFile)) {
    const storedVerifications = JSON.parse(
      fs.readFileSync(doctorVerificationsFile, "utf8"),
    );
    if (Array.isArray(storedVerifications))
      doctorVerifications = storedVerifications;
  }
} catch (error) {
  console.error("تعذر قراءة طلبات توثيق الأطباء:", error);
}
persistJson(doctorVerificationsFile, doctorVerifications);
try {
  if (fs.existsSync(diagnosisReviewsFile)) {
    const storedReviews = JSON.parse(
      fs.readFileSync(diagnosisReviewsFile, "utf8"),
    );
    if (Array.isArray(storedReviews)) {
      for (const storedReview of storedReviews) {
        if (!diagnosisReviews.some((review) => review.id === storedReview.id)) {
          diagnosisReviews.push(storedReview);
        }
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة سجل مراجعات التشخيص:", error);
}

// Step 2.2: Use MongoDB models from src/models/index.ts (removed duplicate schemas)
let mongoEnabled =
  Boolean(MONGODB_URI) && process.env.DISABLE_MONGODB !== "true";

app.get("/healthz", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/readyz", (_req, res) => {
  const ready =
    !IS_PRODUCTION ||
    (mongoEnabled && mongoose.connection.readyState === 1);
  res.status(ready ? 200 : 503).json({
    status: ready ? "ready" : "not_ready",
  });
});

app.get(
  "/api/metrics",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  (_req, res) => {
    const memory = process.memoryUsage();
    res.json({
      service: "medical-diagnosis-system",
      uptimeSeconds: Math.round((Date.now() - requestMetrics.startedAt) / 1000),
      requests: requestMetrics.requests,
      status: {
        "2xx": requestMetrics.status2xx,
        "3xx": requestMetrics.status3xx,
        "4xx": requestMetrics.status4xx,
        "5xx": requestMetrics.status5xx,
      },
      process: {
        rssBytes: memory.rss,
        heapUsedBytes: memory.heapUsed,
        activeSocketConnections: io.engine.clientsCount,
      },
    });
  },
);

// Step 2.2: Use connectDatabase from src/models/index.ts
async function connectDatabase() {
  if (!mongoEnabled) {
    // T2.7: In production, MongoDB is required
    if (IS_PRODUCTION) {
      throw new Error(
        "MONGODB_URI is required in production. Set MONGODB_URI environment variable with valid connection string.",
      );
    }
    // In development, continue without MongoDB (demo mode)
    console.log(
      "MongoDB disabled (DISABLE_MONGODB=true or no MONGODB_URI), running in demo mode",
    );
    return;
  }

  // Connect using the new models with proper schemas and indexes
  const connected = await connectDB(MONGODB_URI, IS_PRODUCTION, ENABLE_DEMO);
  if (!connected) {
    if (IS_PRODUCTION) {
      throw new Error("Failed to connect to MongoDB in production");
    }
    mongoEnabled = false;
    console.warn("MongoDB unavailable; continuing with in-memory demo storage.");
    return;
  }

  // Seed demo data if needed
  if (ENABLE_DEMO && (await UserModel.countDocuments()) === 0) {
    const seedPassword = await bcrypt.hash("123456", 12);
    await UserModel.insertMany(
      users.map((user) => ({
        ...user,
        passwordHash: seedPassword,
      })) as any,
    );
  }
  if (
    ENABLE_DEMO &&
    (await MedicalScanModel.countDocuments()) === 0 &&
    scans.length
  ) {
    await MedicalScanModel.insertMany(scans as any);
  }
  
  // Migrate old verification status values
  const existingDoctors = await UserModel.find({ role: UserRole.DOCTOR } as any)
    .select("id verificationStatus reviewedBy approvedAt")
    .lean();
  for (const doctor of existingDoctors) {
    const hasApprovalEvidence =
      typeof doctor.reviewedBy === "string" &&
      !!doctor.reviewedBy.trim() &&
      typeof doctor.approvedAt === "string" &&
      !Number.isNaN(Date.parse(doctor.approvedAt));
    let migratedStatus: string | undefined;
    if (doctor.verificationStatus === "verified") {
      migratedStatus = hasApprovalEvidence ? "approved" : "pending";
    } else if (
      !doctor.verificationStatus ||
      (doctor.verificationStatus === "approved" && !hasApprovalEvidence)
    ) {
      migratedStatus = "pending";
    }
    if (migratedStatus && migratedStatus !== doctor.verificationStatus) {
      await UserModel.updateOne(
        { id: doctor.id, role: UserRole.DOCTOR },
        { $set: { verificationStatus: migratedStatus } },
      );
    }
  }
  
  // Seed other collections
  if ((await VoiceCallModel.countDocuments()) === 0 && voiceCalls.length) {
    await VoiceCallModel.insertMany(voiceCalls as any);
  }
  if ((await SpecialtyModel.countDocuments()) === 0) {
    await SpecialtyModel.insertMany(defaultSpecialties as any);
  } else {
    specialties = (await SpecialtyModel.find().lean()) as any;
  }
}

function base64Url(value: Buffer | string) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

// Step 1.4: Token generation and cookie management
const JWT_SECRET_KEY = new TextEncoder().encode(JWT_SECRET);
const JWT_ISSUER = "medical-diagnosis-system";
const JWT_AUDIENCE = "medical-app";
const ACCESS_TOKEN_EXPIRY = "15m"; // Short-lived access token
const REFRESH_TOKEN_EXPIRY = "7d"; // Long-lived refresh token

const refreshTokenStore = createRefreshTokenStore(() => mongoEnabled, {
  async insert(token) {
    await RefreshTokenModel.create(token);
  },
  async consume(jti, userId, now) {
    const token = await RefreshTokenModel.findOneAndDelete()
      .where("jti", jti)
      .where("userId", userId)
      .where("expiresAt")
      .gt(now.getTime())
      .lean();
    return Boolean(token);
  },
  async delete(jti) {
    await RefreshTokenModel.deleteOne().where("jti", jti);
  },
});

async function signAccessToken(userId: string): Promise<string> {
  const jti = crypto.randomUUID();
  return await new SignJWT({ sub: userId, type: "access" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setJti(jti)
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .sign(JWT_SECRET_KEY);
}

async function signRefreshToken(userId: string): Promise<string> {
  const jti = crypto.randomUUID();
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days

  await refreshTokenStore.insert({
    jti,
    userId,
    expiresAt: new Date(expiresAt),
  });

  return await new SignJWT({ sub: userId, type: "refresh" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setJti(jti)
    .setExpirationTime(REFRESH_TOKEN_EXPIRY)
    .sign(JWT_SECRET_KEY);
}

async function signToken(userId: string): Promise<string> {
  // Legacy function - kept for compatibility with old code
  return await signAccessToken(userId);
}

function setAuthCookies(
  res: express.Response,
  accessToken: string,
  refreshToken: string,
): void {
  const cookieOptions: express.CookieOptions = {
    httpOnly: true,
    secure: IS_PRODUCTION || COOKIE_SAME_SITE === "none",
    sameSite: COOKIE_SAME_SITE,
    path: "/",
  };

  res.cookie("access_token", accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie("refresh_token", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

function clearAuthCookies(res: express.Response): void {
  res.clearCookie("access_token");
  res.clearCookie("refresh_token");
}

async function revokeRefreshToken(jti: string): Promise<void> {
  await refreshTokenStore.delete(jti);
}

async function verifyToken(
  token: string,
): Promise<{ sub: string; exp: number; jti: string; type?: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET_KEY, {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });
    if (!payload.sub || typeof payload.sub !== "string") return null;
    return {
      sub: payload.sub,
      exp: payload.exp || 0,
      jti: payload.jti || "",
      type: (payload.type as string) || "access",
    };
  } catch {
    return null;
  }
}

// Step 1.4: Extract token from cookies or Authorization header (for backward compatibility during migration)
function extractToken(req: express.Request): string | null {
  // Try cookies first (new way)
  if (req.cookies?.access_token) {
    return req.cookies.access_token;
  }

  // Fall back to Authorization header (old way - will be removed after migration)
  const header = req.header("Authorization");
  if (header?.startsWith("Bearer ")) {
    return header.slice(7);
  }

  return null;
}

async function findUserByEmail(email: string) {
  // Step 1.7: Block demo accounts in production
  const normalizedEmail = email.toLowerCase();
  if (IS_PRODUCTION && DEMO_ACCOUNT_EMAILS.has(normalizedEmail)) return null;
  if (mongoEnabled) {
    const doc = await UserModel.findOne({ email: normalizedEmail })
      .select("+passwordHash")
      .lean();
    if (!doc) return null;
    return { ...doc, passwordHash: doc.passwordHash } as any;
  }
  return users.find((u) => u.email.toLowerCase() === normalizedEmail) as any;
}

async function findUserById(id: string) {
  // Step 1.7: Hide demo accounts in production
  if (IS_PRODUCTION && DEMO_USER_IDS.has(id)) return null;
  if (mongoEnabled) return await UserModel.findOne({ id }).lean();
  return users.find((u) => u.id === id) || null;
}

async function findPatientById(id: string) {
  // Step 1.7: Hide demo accounts in production
  if (IS_PRODUCTION && DEMO_USER_IDS.has(id)) return null;
  if (mongoEnabled) {
    return await UserModel.findOne({ id, role: UserRole.PATIENT }).lean();
  }
  return users.find((u) => u.id === id && u.role === UserRole.PATIENT) || null;
}

function isDoctorApproved(authUser: any): boolean {
  return (
    authUser?.role === UserRole.DOCTOR &&
    authUser.verificationStatus === "approved" &&
    typeof authUser.reviewedBy === "string" &&
    !!authUser.reviewedBy.trim() &&
    typeof authUser.approvedAt === "string" &&
    !Number.isNaN(Date.parse(authUser.approvedAt))
  );
}

async function hasPatientAccess(
  authUser: any,
  patientId: string,
): Promise<boolean> {
  if (authUser?.role === UserRole.DOCTOR && !isDoctorApproved(authUser))
    return false;
  const patient = await findPatientById(patientId);
  return !!patient && canAccessPatient(authUser, patient);
}

function doctorApprovalStatus(
  user: any,
): "pending" | "approved" | "rejected" | "suspended" {
  if (isDoctorApproved(user)) return "approved";
  if (
    user?.verificationStatus === "rejected" ||
    user?.verificationStatus === "suspended"
  ) {
    return user.verificationStatus;
  }
  return "pending";
}

async function findAssignedPatients(authUser: any): Promise<any[]> {
  if (authUser.role === UserRole.ADMIN) {
    return mongoEnabled
      ? await UserModel.find({
          role: UserRole.PATIENT,
          ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
        }).lean()
      : users.filter(
          (user) =>
            user.role === UserRole.PATIENT &&
            !(IS_PRODUCTION && DEMO_USER_IDS.has(user.id)),
        );
  }
  if (authUser.role !== UserRole.DOCTOR) return [];
  if (!isDoctorApproved(authUser)) return [];
  return mongoEnabled
    ? await UserModel.find({
        role: UserRole.PATIENT,
        assignedDoctorIds: authUser.id,
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
      }).lean()
    : users.filter((user) => {
        if (user.role !== UserRole.PATIENT) return false;
        if (IS_PRODUCTION && DEMO_USER_IDS.has(user.id)) return false;
        return canAccessPatient(authUser, user as any);
      });
}

type ListCursor = { sortValue: string; id: string };

function readListCursor(value: unknown): ListCursor | null {
  if (typeof value !== "string" || !value) return null;
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (typeof parsed.sortValue !== "string" || typeof parsed.id !== "string") return null;
    return { sortValue: parsed.sortValue, id: parsed.id };
  } catch {
    return null;
  }
}

function makeListCursor(sortValue: string, id: string): string {
  return Buffer.from(JSON.stringify({ sortValue, id })).toString("base64url");
}

function listLimit(value: unknown, fallback = 20): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(100, Math.max(1, Math.floor(parsed))) : fallback;
}

function paginateDescending<T extends { id: string }>(
  records: T[],
  limit: number,
  cursor: ListCursor | null,
  getSortValue: (record: T) => string,
) {
  const afterCursor = cursor
    ? records.filter((record) => {
        const value = getSortValue(record);
        return value < cursor.sortValue || (value === cursor.sortValue && record.id < cursor.id);
      })
    : records;
  const page = afterCursor.slice(0, limit + 1);
  const hasMore = page.length > limit;
  const items = page.slice(0, limit);
  const last = items[items.length - 1];
  return {
    items,
    hasMore,
    nextCursor: hasMore && last ? makeListCursor(getSortValue(last), last.id) : null,
  };
}

function normalizeSpecialtyValue(value: unknown): string {
  return String(value || "")
    .toLowerCase()
    .replace(/أخصائي\s*/g, "")
    .replace(/أمراض\s*/g, "")
    .replace(/طب\s*/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "")
    .trim();
}

function isScanAccessibleToDoctor(authUser: any, scan: any): boolean {
  if (authUser.role !== UserRole.DOCTOR) return true;
  if (!isDoctorApproved(authUser)) return false;

  // For T2.5: Assigned doctor sees all scans of their patient
  // Check if the scan belongs to a patient assigned to this doctor
  // T2.5: Doctor must be assigned to the patient
  // Specialty matching is optional filtering in UI, not access control
  if (scan.patientId) {
    const patient = users.find(
      (u) => u.id === scan.patientId && u.role === UserRole.PATIENT,
    );
    if (patient && (patient.assignedDoctorIds || []).includes(authUser.id)) {
      return true;
    }
  }

  // Not assigned to this patient
  return false;
}

// Step 1.4: Updated authentication middleware using cookies
async function requireAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  const token = extractToken(req);
  const payload = token ? await verifyToken(token) : null;

  if (!payload) {
    clearAuthCookies(res); // Clear any stale cookies
    return res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
  }

  const user = await findUserById(payload.sub);
  if (!user) {
    clearAuthCookies(res);
    return res.status(401).json({ error: "الجلسة غير صالحة." });
  }

  (req as express.Request & { authUser?: any }).authUser = user;
  next();
}

function requireRoles(...roles: UserRole[]) {
  return (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (!authUser || !roles.includes(authUser.role as UserRole)) {
      return res
        .status(403)
        .json({ error: "ليس لديك صلاحية لتنفيذ هذا الإجراء." });
    }
    next();
  };
}

function requireApprovedDoctor(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (!authUser) {
    return res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
  }
  if (authUser.role === UserRole.ADMIN) {
    next();
    return;
  }
  if (authUser.role !== UserRole.DOCTOR) {
    return res
      .status(403)
      .json({ error: "هذه الخدمة متاحة للأطباء المعتمدين فقط." });
  }
  if (!isDoctorApproved(authUser)) {
    const status =
      authUser.verificationStatus === "rejected"
        ? "مرفوض"
        : authUser.verificationStatus === "suspended"
          ? "معلّق"
          : "قيد المراجعة";
    return res.status(403).json({
      error: `حسابك الطبي ${status} ولا يملك صلاحية الوصول إلى بيانات المرضى.`,
      approvalStatus:
        authUser.verificationStatus === "verified"
          ? "approved"
          : authUser.verificationStatus,
    });
  }
  next();
}

function publicUser(user: any) {
  if (!user) return user;
  const { passwordHash, password, ...safe } = user;
  if (safe.role === UserRole.DOCTOR)
    safe.verificationStatus = doctorApprovalStatus(safe);
  return safe;
}

// ==========================================
// Authentication Endpoints
// ==========================================

// T3.3: Rate limit for login (10 attempts per 15 minutes per IP)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    error: "تجاوزت الحد المسموح من محاولات تسجيل الدخول. حاول لاحقاً.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// T3.3: Rate limit for registration (5 accounts per hour per IP)
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { error: "تجاوزت الحد المسموح من عمليات التسجيل. حاول لاحقاً." },
  standardHeaders: true,
  legacyHeaders: false,
});

// T3.3: Rate limit for AI diagnosis (10 per hour per IP)
const diagnoseLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { error: "تجاوزت الحد المسموح من طلبات التشخيص. حاول لاحقاً." },
  standardHeaders: true,
  legacyHeaders: false,
});

// T3.3: Rate limit for chat (60 messages per hour per IP)
const chatLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 60,
  message: { error: "تجاوزت الحد المسموح من رسائل الدردشة. حاول لاحقاً." },
  standardHeaders: true,
  legacyHeaders: false,
});

// Step 1.5: Rate limit for file uploads (20 uploads per hour per IP)
const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  message: { error: "تجاوزت الحد المسموح من عمليات رفع الملفات. حاول لاحقاً." },
  standardHeaders: true,
  legacyHeaders: false,
});

// Step 1.5: General API rate limiter (100 requests per 15 minutes per IP)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: "تجاوزت الحد المسموح من الطلبات. حاول لاحقاً." },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) =>
    process.env.NODE_ENV !== "production" &&
    (req.path === "/config" || req.path === "/auth/me" || req.path === "/auth/demo"),
});

// Step 1.3: Track failed login attempts per email (in-memory for now)
const failedLoginAttempts = new Map<
  string,
  { count: number; lockedUntil?: number }
>();
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function checkLoginLockout(email: string): {
  locked: boolean;
  remainingTime?: number;
} {
  const record = failedLoginAttempts.get(email);
  if (!record || !record.lockedUntil) return { locked: false };

  const now = Date.now();
  if (now < record.lockedUntil) {
    const remainingMs = record.lockedUntil - now;
    return { locked: true, remainingTime: Math.ceil(remainingMs / 60000) }; // minutes
  }

  // Lockout expired, reset
  failedLoginAttempts.delete(email);
  return { locked: false };
}

function recordFailedLogin(email: string): void {
  const record = failedLoginAttempts.get(email) || { count: 0 };
  record.count += 1;

  if (record.count >= MAX_LOGIN_ATTEMPTS) {
    record.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
  }

  failedLoginAttempts.set(email, record);
}

function clearFailedLogins(email: string): void {
  failedLoginAttempts.delete(email);
}

// Step 1.5: Apply general rate limiter to all API routes
app.use("/api", apiLimiter);

app.post("/api/auth/login", loginLimiter, async (req, res) => {
  // T3.3: Normalize email
  const { email: rawEmail, password } = req.body;
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "البريد الإلكتروني وكلمة المرور مطلوبان." });
  }

  // Step 1.3: Check if account is temporarily locked
  const lockout = checkLoginLockout(email);
  if (lockout.locked) {
    return res.status(429).json({
      error: `الحساب مقفل مؤقتاً بسبب محاولات تسجيل دخول فاشلة متعددة. حاول مرة أخرى بعد ${lockout.remainingTime} دقيقة.`,
    });
  }

  try {
    const user = (await findUserByEmail(email)) as any;
    if (!user) {
      recordFailedLogin(email); // Step 1.3: Track failed attempt
      return res
        .status(401)
        .json({ error: "اسم المستخدم غير موجود أو كلمة المرور خاطئة." });
    }

    const hash = user.passwordHash || (user as any).password;
    if (!hash || !(await bcrypt.compare(password, hash))) {
      recordFailedLogin(email); // Step 1.3: Track failed attempt
      return res
        .status(401)
        .json({ error: "اسم المستخدم غير موجود أو كلمة المرور خاطئة." });
    }

    // Step 1.3: Successful login - clear failed attempts
    clearFailedLogins(email);

    // Step 1.3: Rehash if using old bcrypt rounds (upgrade to 12 rounds)
    if (hash.startsWith("$2a$") || hash.startsWith("$2b$")) {
      const rounds = parseInt(hash.split("$")[2]);
      if (rounds < 12) {
        const newHash = await bcrypt.hash(password, 12);
        user.passwordHash = newHash;
        if (mongoEnabled) {
          await UserModel.findOneAndUpdate(
            { id: user.id },
            { $set: { passwordHash: newHash } },
          );
        } else {
          persistJson(usersFile, users);
        }
      }
    }

    await createAuditLog(req, user, "login", "user", user.id);

    // Step 1.4: Set httpOnly cookies instead of returning token
    const accessToken = await signAccessToken(user.id);
    const refreshToken = await signRefreshToken(user.id);
    setAuthCookies(res, accessToken, refreshToken);

    // Return user data only (no token in response body)
    res.json({ user: publicUser(user) });
  } catch (error) {
    console.error("Login failed:", error);
    res.status(500).json({ error: "تعذر تسجيل الدخول حالياً." });
  }
});

app.get("/api/auth/me", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  res.json(publicUser(authUser));
});

// Step 1.4: Logout endpoint - clears cookies and revokes refresh token
app.post("/api/auth/logout", requireAuth as any, async (req, res) => {
  try {
    const authUser = (req as any).authUser;

    // Revoke refresh token if present
    if (req.cookies?.refresh_token) {
      const payload = await verifyToken(req.cookies.refresh_token);
      if (payload?.jti) {
        await revokeRefreshToken(payload.jti);
      }
    }

    // Step 1.9: Audit log for logout
    if (authUser) {
      await createAuditLog(req, authUser, "logout", "user", authUser.id);
    }

    clearAuthCookies(res);
    res.json({ message: "تم تسجيل الخروج بنجاح" });
  } catch (error) {
    clearAuthCookies(res);
    res.status(500).json({ error: "حدث خطأ أثناء تسجيل الخروج" });
  }
});

// Step 1.4: Refresh token endpoint - issues new access token
app.post("/api/auth/refresh", async (req, res) => {
  try {
    const refreshToken = req.cookies?.refresh_token;
    if (!refreshToken) {
      return res.status(401).json({ error: "لا يوجد refresh token" });
    }

    const payload = await verifyToken(refreshToken);
    if (!payload || payload.type !== "refresh") {
      clearAuthCookies(res);
      return res.status(401).json({ error: "Refresh token غير صالح" });
    }

    // Atomically consume the token so it cannot be used twice.
    const tokenIsValid = await refreshTokenStore.consume(
      payload.jti,
      payload.sub,
      new Date(),
    );
    if (!tokenIsValid) {
      clearAuthCookies(res);
      return res.status(401).json({ error: "Refresh token منتهي الصلاحية" });
    }

    const user = await findUserById(payload.sub);
    if (!user) {
      clearAuthCookies(res);
      return res.status(401).json({ error: "المستخدم غير موجود" });
    }

    // Issue new access token
    const newAccessToken = await signAccessToken(user.id);

    // Rotate the refresh token after consuming the old one.
    const newRefreshToken = await signRefreshToken(user.id);

    setAuthCookies(res, newAccessToken, newRefreshToken);
    res.json({ user: publicUser(user) });
  } catch (error) {
    console.error("Token refresh failed:", error);
    clearAuthCookies(res);
    res.status(401).json({ error: "فشل تحديث الجلسة" });
  }
});

// T2.9: Config endpoint for client-side feature flags
app.get("/api/config", (req, res) => {
  res.json({
    demoEnabled: ENABLE_DEMO,
  });
});

// T2.3: Serve files from object storage with ownership checks
app.get("/api/storage/:key", requireAuth as any, async (req, res) => {
  try {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const { key } = req.params;
    
    if (!key) {
      return res.status(400).json({ error: "Storage key is required" });
    }
    
    // Decode the key (it was URL-encoded)
    const storageKey = decodeURIComponent(key);
    
    // Check ownership: scan images
    if (storageKey.startsWith("scans/")) {
      const scan = mongoEnabled
        ? await MedicalScanModel.findOne({ storageKey }).lean()
        : scans.find((item) => item.storageKey === storageKey);
      if (!scan) {
        return res.status(404).json({ error: "File not found" });
      }
      
      // Verify access to this scan's patient
      if (!(await hasPatientAccess(authUser, scan.patientId))) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Retrieve file from storage
      const storage = getStorage();
      const fileBuffer = await storage.get(storageKey);
      
      if (!fileBuffer) {
        return res.status(404).json({ error: "File not found in storage" });
      }
      
      // Set appropriate content type
      res.setHeader("Content-Type", scan.mimeType || "application/octet-stream");
      res.setHeader("Cache-Control", "private, max-age=3600"); // 1 hour cache
      return res.send(fileBuffer);
    }
    
    // Check ownership: verification documents
    if (storageKey.startsWith("verifications/")) {
      const verification = mongoEnabled
        ? await DoctorVerificationModel.findOne({
            "documents.storageKey": storageKey,
          }).lean()
        : doctorVerifications.find((item) =>
            (item.documents || []).some(
              (document: any) => document.storageKey === storageKey,
            ),
          );
      
      if (!verification) {
        return res.status(404).json({ error: "File not found" });
      }
      
      // Only the doctor who uploaded it or admins can view verification documents
      if (
        authUser.id !== verification.doctorId &&
        authUser.role !== UserRole.ADMIN
      ) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Retrieve file from storage
      const storage = getStorage();
      const fileBuffer = await storage.get(storageKey);
      
      if (!fileBuffer) {
        return res.status(404).json({ error: "File not found in storage" });
      }
      
      // Find the document metadata
      const doc = (verification.documents || []).find(
        (d: any) => d.storageKey === storageKey,
      );
      
      // Set appropriate content type
      res.setHeader(
        "Content-Type",
        doc?.mimeType || "application/octet-stream",
      );
      res.setHeader("Cache-Control", "private, max-age=3600");
      return res.send(fileBuffer);
    }
    
    return res.status(404).json({ error: "File not found" });
  } catch (error) {
    console.error("Error serving file from storage:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Step 1.10: Consent endpoints for privacy compliance
app.post("/api/consent", requireAuth as any, async (req, res) => {
  try {
    const authUser = (req as any).authUser;
    const { consentType = "ai_analysis", granted } = req.body;

    if (typeof granted !== "boolean") {
      return res
        .status(400)
        .json({ error: "يجب تحديد حالة الموافقة (granted: true/false)" });
    }

    await recordConsent(req, authUser.id, consentType, granted);
    await createAuditLog(
      req,
      authUser,
      granted ? "consent.grant" : "consent.revoke",
      "consent",
      consentType,
    );

    res.json({
      message: granted ? "تم تسجيل موافقتك بنجاح" : "تم سحب موافقتك",
      consentType,
      granted,
      version: PRIVACY_POLICY_VERSION,
    });
  } catch (error) {
    console.error("Consent recording failed:", error);
    res.status(500).json({ error: "فشل في تسجيل الموافقة" });
  }
});

app.get("/api/consent", requireAuth as any, async (req, res) => {
  try {
    const authUser = (req as any).authUser;
    const consentType = (req.query.type as string) || "ai_analysis";

    const hasConsent = await hasUserConsent(authUser.id, consentType);

    res.json({
      hasConsent,
      consentType,
      version: PRIVACY_POLICY_VERSION,
    });
  } catch (error) {
    console.error("Consent check failed:", error);
    res.status(500).json({ error: "فشل في التحقق من الموافقة" });
  }
});

app.delete("/api/account", requireAuth as any, async (req, res) => {
  try {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const userId = authUser.id;

    await createAuditLog(
      req,
      authUser,
      "account.delete",
      "account",
      userId,
    );

    if (mongoEnabled) {
      const ownedScans = await MedicalScanModel.find({ patientId: userId })
        .select("storageKey")
        .lean();
      await Promise.all(
        ownedScans
          .map((scan: any) => scan.storageKey)
          .filter((key: string | undefined): key is string => Boolean(key))
          .map((key: string) => getStorage().delete(key)),
      );

      await Promise.all([
        UserModel.deleteOne({ id: userId }),
        MedicalScanModel.deleteMany({ patientId: userId }),
        DiagnosisReviewModel.deleteMany({
          $or: [{ patientId: userId }, { reviewerId: userId }],
        }),
        ConversationModel.deleteMany({
          $or: [{ patientId: userId }, { doctorId: userId }],
        }),
        NotificationModel.deleteMany({ recipientId: userId }),
        VoiceCallModel.deleteMany({
          $or: [{ patientId: userId }, { doctorId: userId }],
        }),
        DoctorVerificationModel.deleteMany({
          $or: [{ userId }, { doctorId: userId }],
        }),
        ConsentModel.deleteMany({ userId }),
        RefreshTokenModel.deleteMany({ userId }),
        AuditLogModel.updateMany(
          { actorId: userId },
          { $set: { actorId: "deleted-account", actorName: "حساب محذوف" } },
        ),
      ]);
    } else {
      const ownedScans = scans.filter((scan) => scan.patientId === userId);
      await Promise.all(
        ownedScans
          .map((scan) => scan.storageKey)
          .filter((key): key is string => Boolean(key))
          .map((key) => getStorage().delete(key)),
      );

      for (let index = users.length - 1; index >= 0; index--) {
        if (users[index].id === userId) users.splice(index, 1);
      }
      for (let index = scans.length - 1; index >= 0; index--) {
        if (scans[index].patientId === userId) scans.splice(index, 1);
      }
      for (let index = voiceCalls.length - 1; index >= 0; index--) {
        if (
          voiceCalls[index].patientId === userId ||
          voiceCalls[index].doctorId === userId
        ) voiceCalls.splice(index, 1);
      }
      for (let index = diagnosisReviews.length - 1; index >= 0; index--) {
        if (
          diagnosisReviews[index].patientId === userId ||
          diagnosisReviews[index].reviewerId === userId
        ) diagnosisReviews.splice(index, 1);
      }
      for (let index = notifications.length - 1; index >= 0; index--) {
        if (notifications[index].recipientId === userId) notifications.splice(index, 1);
      }
      for (let index = doctorVerifications.length - 1; index >= 0; index--) {
        if (
          doctorVerifications[index].userId === userId ||
          doctorVerifications[index].doctorId === userId
        ) doctorVerifications.splice(index, 1);
      }
      for (let index = consents.length - 1; index >= 0; index--) {
        if (consents[index].userId === userId) consents.splice(index, 1);
      }
      for (const conversationId of Object.keys(conversations)) {
        const conversation = conversations[conversationId];
        if (conversation.patientId === userId) delete conversations[conversationId];
      }
      for (const log of auditLogs) {
        if (log.actorId === userId) {
          log.actorId = "deleted-account";
          log.actorName = "حساب محذوف";
        }
      }

      persistJson(usersFile, users);
      persistJson(scansFile, scans);
      persistJson(callsFile, voiceCalls);
      persistJson(diagnosisReviewsFile, diagnosisReviews);
      persistJson(notificationsFile, notifications);
      persistJson(doctorVerificationsFile, doctorVerifications);
      persistJson(auditLogsFile, auditLogs);
    }

    clearAuthCookies(res);
    res.json({
      success: true,
      message: "تم حذف الحساب والبيانات المرتبطة به بنجاح.",
    });
  } catch (error) {
    console.error("Account deletion failed:", error);
    res.status(500).json({ error: "تعذر حذف الحساب والبيانات المرتبطة به." });
  }
});

// Step 1.8: ICE servers endpoint - provides TURN credentials securely from server
// This prevents TURN secrets from being embedded in the frontend bundle
app.get("/api/calls/ice-servers", requireAuth as any, async (req, res) => {
  try {
    const iceServers: RTCIceServer[] = [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
    ];

    // Add TURN server if configured (read from server env, not client env)
    const turnUrl = process.env.TURN_URL;
    const turnUsername = process.env.TURN_USERNAME;
    const turnCredential = process.env.TURN_CREDENTIAL;

    if (turnUrl) {
      iceServers.push({
        urls: turnUrl,
        ...(turnUsername ? { username: turnUsername } : {}),
        ...(turnCredential ? { credential: turnCredential } : {}),
      });
    }

    res.json({ iceServers });
  } catch (error) {
    console.error("Failed to generate ICE servers:", error);
    res.status(500).json({ error: "فشل في الحصول على إعدادات الاتصال" });
  }
});

app.post("/api/auth/register", registerLimiter, async (req, res) => {
  const {
    name,
    email: rawEmail,
    password,
    role,
    age,
    gender,
    phone,
    specialty,
    specialtyLabel,
  } = req.body;

  // T3.3: Normalize email
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!name || !email || !password || !role) {
    return res
      .status(400)
      .json({ error: "يرجى تعبئة جميع الحقول المطلوبة للتسجيل." });
  }

  // Step 1.3: Unified password policy - minimum 10 characters
  if (typeof password !== "string" || password.length < 10) {
    return res
      .status(400)
      .json({ error: "كلمة المرور يجب أن تكون 10 أحرف على الأقل." });
  }

  if (!Object.values(UserRole).includes(role as UserRole)) {
    return res.status(400).json({ error: "نوع الحساب غير صالح." });
  }

  if (role === UserRole.ADMIN) {
    return res.status(403).json({ error: "لا يمكن إنشاء حساب مسؤول مباشرة." });
  }
  const doctorSpecialtyLabel = String(specialtyLabel || specialty || "").trim();
  if (role === UserRole.DOCTOR && !doctorSpecialtyLabel) {
    return res
      .status(400)
      .json({ error: "التخصص الطبي مطلوب عند التسجيل كطبيب." });
  }

  try {
    if (await findUserByEmail(email))
      return res
        .status(400)
        .json({ error: "هذا البريد الإلكتروني مسجل بالفعل." });
    // Step 1.3: Hash with bcrypt rounds = 12 (industry standard)
    const passwordHash = await bcrypt.hash(password, 12);
    const newUser: User & {
      passwordHash: string;
      verificationStatus?: "pending" | "verified" | "rejected";
    } = {
      id: newId("u"),
      email: email.toLowerCase(),
      name,
      role: role as UserRole,
      avatarUrl: "/default-avatar.svg",
      age: age ? Number(age) : undefined,
      gender,
      phone,
      specialtyLabel:
        role === UserRole.DOCTOR ? doctorSpecialtyLabel : undefined,
      specialty:
        role === UserRole.DOCTOR
          ? specialtyKeyByLabel[doctorSpecialtyLabel] || null
          : undefined,
      verificationStatus: role === UserRole.DOCTOR ? "pending" : undefined,
      passwordHash,
    };

    if (mongoEnabled) {
      await UserModel.create(newUser);
    } else {
      users.push(newUser);
      persistJson(usersFile, users);
    }
    await createAuditLog(req, newUser, "register", "user", newUser.id);

    // Step 1.4: Set httpOnly cookies for new user
    const accessToken = await signAccessToken(newUser.id);
    const refreshToken = await signRefreshToken(newUser.id);
    setAuthCookies(res, accessToken, refreshToken);

    res.status(201).json({ user: publicUser(newUser) });
  } catch (error) {
    console.error("Registration failed:", error);
    res.status(500).json({ error: "تعذر إنشاء الحساب حالياً." });
  }
});

// One-click demo login (used by the Auth quick-login buttons)
// ⛔ CRITICAL FIX: Gate behind ENABLE_DEMO env var - disable in production
if (ENABLE_DEMO) {
  app.post("/api/auth/demo", async (req, res) => {
    try {
      const { role } = req.body || {};
      let demoUser: User | undefined;

      if (role === UserRole.DOCTOR) {
        demoUser = users.find((u) => u.role === UserRole.DOCTOR);
      } else if (role === UserRole.ADMIN) {
        demoUser = users.find((u) => u.role === UserRole.ADMIN);
      } else if (role === UserRole.PATIENT) {
        demoUser = users.find((u) => u.role === UserRole.PATIENT);
      }

      if (!demoUser) {
        return res
          .status(404)
          .json({ error: "حساب تجريبي غير متاح لهذا الدور." });
      }

      await createAuditLog(req, demoUser, "demo_login", "user", demoUser.id);

      // Step 1.4: Set httpOnly cookies for demo login
      const accessToken = await signAccessToken(demoUser.id);
      const refreshToken = await signRefreshToken(demoUser.id);
      setAuthCookies(res, accessToken, refreshToken);

      res.json({ user: publicUser(demoUser) });
    } catch (error) {
      console.error("Demo login audit failed:", error);
      res.status(500).json({ error: "تعذر تسجيل الدخول التجريبي حالياً." });
    }
  });
} else {
  // Step 1.7: Demo mode disabled - return 404 for demo endpoint
  app.post("/api/auth/demo", (_req, res) => {
    res.status(404).json({
      error: "الدخول التجريبي غير متاح في بيئة الإنتاج.",
      message: "Demo login is not available in production environment.",
    });
  });
}

app.use("/api", async (req, res, next) => {
  try {
    const header = req.header("Authorization");
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
    const payload = token ? await verifyToken(token) : null;
    if (!payload) return next();

    const authUser = await findUserById(payload.sub);
    if (
      !authUser ||
      authUser.role !== UserRole.DOCTOR ||
      isDoctorApproved(authUser)
    ) {
      return next();
    }

    const isSelfService =
      (req.method === "GET" &&
        [
          "/auth/me",
          "/doctors/me",
          "/doctor-verifications/me",
          "/notifications",
        ].includes(req.path)) ||
      (req.method === "POST" &&
        (req.path === "/doctor-verifications" ||
          /^\/notifications\/[^/]+\/read$/.test(req.path))) ||
      (req.method === "PATCH" &&
        req.path === `/doctors/${encodeURIComponent(authUser.id)}`);
    if (isSelfService) {
      (req as express.Request & { authUser?: any }).authUser = authUser;
      return next();
    }

    const status = doctorApprovalStatus(authUser);
    return res.status(403).json({
      error: `حسابك الطبي ${status === "rejected" ? "مرفوض" : status === "suspended" ? "معلّق" : "قيد المراجعة"}، ومتاح لك فقط ملفك الشخصي وطلب التحقق حتى يعتمدك مسؤول.`,
      approvalStatus: status,
    });
  } catch (error) {
    next(error);
  }
});

// ==========================================
// Medical Specialties
// ==========================================

app.get(
  "/api/specialties",
  requireAuth as any,
  requireRoles(UserRole.PATIENT, UserRole.ADMIN) as any,
  async (req, res) => {
  if (mongoEnabled) {
    specialties = (await SpecialtyModel.find({ active: true })
      .sort({ nameEn: 1 })
      .lean()) as any;
  }
  res.json(specialties.filter((s) => s.active));
  },
);

app.post(
  "/api/specialties",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const { nameAr, nameEn, active = true } = req.body || {};
    if (!nameAr || !nameEn) {
      return res
        .status(400)
        .json({ error: "اسم التخصص بالعربية والإنجليزية مطلوب." });
    }
    const specialty = {
      id: newId("specialty"),
      nameAr: String(nameAr).trim(),
      nameEn: String(nameEn).trim(),
      active: Boolean(active),
    };
    if (mongoEnabled) await SpecialtyModel.create(specialty);
    else specialties.push(specialty);
    res.status(201).json(specialty);
  },
);

app.patch(
  "/api/specialties/:id",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const { id } = req.params;
    const updates: Record<string, unknown> = {};
    if (req.body.nameAr !== undefined)
      updates.nameAr = String(req.body.nameAr).trim();
    if (req.body.nameEn !== undefined)
      updates.nameEn = String(req.body.nameEn).trim();
    if (req.body.active !== undefined)
      updates.active = Boolean(req.body.active);
    if (mongoEnabled) {
      const updated = await SpecialtyModel.findOneAndUpdate(
        { id },
        { $set: updates },
        { new: true },
      ).lean();
      if (!updated) return res.status(404).json({ error: "التخصص غير موجود." });
      return res.json(updated);
    }
    const specialty = specialties.find((s) => s.id === id);
    if (!specialty) return res.status(404).json({ error: "التخصص غير موجود." });
    Object.assign(specialty, updates);
    res.json(specialty);
  },
);

app.delete(
  "/api/specialties/:id",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const { id } = req.params;
    if (mongoEnabled) {
      const deleted = await SpecialtyModel.findOneAndUpdate(
        { id },
        { $set: { active: false } },
        { new: true },
      ).lean();
      if (!deleted) return res.status(404).json({ error: "التخصص غير موجود." });
      return res.json({ success: true });
    }
    const specialty = specialties.find((s) => s.id === id);
    if (!specialty) return res.status(404).json({ error: "التخصص غير موجود." });
    specialty.active = false;
    res.json({ success: true });
  },
);

async function createNotification(
  recipientId: string,
  notification: Omit<
    any,
    "id" | "recipientId" | "createdAt" | "read" | "dedupeKey"
  > & { eventKey?: string },
) {
  if (notification.type !== "verification") {
    const recipient = await findUserById(recipientId);
    if (recipient?.role === UserRole.DOCTOR && !isDoctorApproved(recipient))
      return null;
  }
  // Build dedupe key from eventKey if provided, or type + related entities
  let dedupeKey: string;
  if (notification.eventKey) {
    dedupeKey = `${recipientId}:${notification.eventKey}`;
  } else {
    const dedupeKeyParts: string[] = [notification.type];
    if (notification.relatedEntity)
      dedupeKeyParts.push(notification.relatedEntity);
    if (notification.relatedId) dedupeKeyParts.push(notification.relatedId);
    if (notification.diagnosisReviewId)
      dedupeKeyParts.push(notification.diagnosisReviewId);
    dedupeKey = `${recipientId}:${dedupeKeyParts.join(":")}`;
  }
  const existing = mongoEnabled
    ? await NotificationModel.findOne({ dedupeKey }).lean()
    : notifications.find((item) => item.dedupeKey === dedupeKey);
  if (existing) return existing;

  const record = {
    id: newId("notification"),
    recipientId,
    dedupeKey,
    read: false,
    createdAt: new Date().toISOString(),
    // Ensure all required fields exist with defaults
    type: notification.type || "general",
    title: notification.title || "",
    message: notification.message || "",
    // Extended fields for notification data structure
    patientId: notification.patientId,
    doctorId: notification.doctorId,
    scanId: notification.scanId,
    diagnosisReviewId: notification.diagnosisReviewId,
    // Additional structured details
    details: notification.details || {},
    // For backward compatibility with existing JSON format
    relatedEntity: notification.relatedEntity,
    relatedId: notification.relatedId,
  };
  if (mongoEnabled) {
    try {
      await NotificationModel.create(record);
    } catch (error) {
      const code =
        error && typeof error === "object"
          ? (error as { code?: number }).code
          : undefined;
      if (code !== 11000) throw error;
      const duplicate = await NotificationModel.findOne({ dedupeKey }).lean();
      if (duplicate) return duplicate;
      throw error;
    }
  } else {
    notifications.unshift(record);
    try {
      persistJson(notificationsFile, notifications);
    } catch (error) {
      notifications.shift();
      throw error;
    }
  }
  io.to(recipientId).emit("notification:new", record);
  return record;
}

async function createAuditLog(
  req: express.Request,
  actor: any,
  action: string,
  entity: string,
  entityId: string,
) {
  const record = {
    id: newId("audit"),
    actorId: actor.id,
    actorName: actor.name,
    actorRole: actor.role,
    action,
    entity,
    entityId,
    ipAddress: req.ip,
    userAgent: req.get("user-agent")?.slice(0, 256),
    createdAt: new Date().toISOString(),
  };
  if (mongoEnabled) {
    await AuditLogModel.create(record);
  } else {
    auditLogs.unshift(record);
    try {
      persistJson(auditLogsFile, auditLogs);
    } catch (error) {
      auditLogs.shift();
      throw error;
    }
  }
  return record;
}

async function auditChangeOrRespond(
  req: express.Request,
  res: express.Response,
  actor: any,
  action: string,
  entity: string,
  entityId: string,
): Promise<boolean> {
  try {
    await createAuditLog(req, actor, action, entity, entityId);
    return true;
  } catch (error) {
    console.error(`Audit log persistence failed for ${action}:`, error);
    res
      .status(500)
      .json({ error: "تم تنفيذ العملية لكن تعذر حفظ سجل التدقيق." });
    return false;
  }
}

// Step 1.10: Consent management functions
async function hasUserConsent(
  userId: string,
  consentType: string = "ai_analysis",
): Promise<boolean> {
  // Find the most recent consent record for this user and type
  const userConsents = consents
    .filter((c: any) => c.userId === userId && c.consentType === consentType)
    .sort((a: any, b: any) => b.grantedAt.localeCompare(a.grantedAt));

  if (userConsents.length === 0) return false;

  const latest = userConsents[0];
  // Check if consent is granted and not revoked
  return latest.granted && !latest.revokedAt;
}

async function recordConsent(
  req: express.Request,
  userId: string,
  consentType: string,
  granted: boolean,
): Promise<void> {
  const record = {
    id: newId("consent"),
    userId,
    consentType,
    granted,
    version: PRIVACY_POLICY_VERSION,
    ipAddress: req.ip,
    userAgent: req.get("user-agent")?.slice(0, 256),
    grantedAt: new Date().toISOString(),
    revokedAt: granted ? undefined : new Date().toISOString(),
  };

  consents.unshift(record);
  // Note: In production with MongoDB, this would be persisted to database
}

app.get(
  "/api/audit-logs",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
    const limit = listLimit(req.query.limit, 50);
    const cursor = readListCursor(req.query.cursor);
    let records: any[];
    let total = 0;
    if (mongoEnabled) {
      const query: Record<string, any> = {};
      total = await AuditLogModel.countDocuments(query);
      if (paged && cursor) query.$or = [
        { createdAt: { $lt: cursor.sortValue } },
        { createdAt: cursor.sortValue, id: { $lt: cursor.id } },
      ];
      const dbQuery = AuditLogModel.find(query).sort({ createdAt: -1, id: -1 });
      dbQuery.limit(paged ? limit + 1 : 100);
      records = await dbQuery.lean();
    } else {
      records = [...auditLogs].sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
      total = records.length;
    }
    if (!paged) return res.json(records.slice(0, 100));
    const page = paginateDescending(records, limit, cursor, (record) => String(record.createdAt));
    res.json({ ...page, total, items: page.items });
  },
);

app.get("/api/notifications", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
  const limit = listLimit(req.query.limit, 30);
  const cursor = readListCursor(req.query.cursor);
  const type = typeof req.query.type === "string" ? req.query.type : "";
  const read = typeof req.query.read === "string" ? req.query.read === "true" : undefined;
  const from = typeof req.query.from === "string" ? req.query.from : "";
  const to = typeof req.query.to === "string" ? req.query.to : "";
  let records: any[];
  let total: number;
  if (mongoEnabled) {
    const query: Record<string, any> = { recipientId: authUser.id };
    if (type) query.type = type;
    if (read !== undefined) query.read = read;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) query.type = "verification";
    if (from || to) query.createdAt = { ...(from ? { $gte: from } : {}), ...(to ? { $lte: `${to}T23:59:59.999Z` } : {}) };
    total = await NotificationModel.countDocuments(query);
    if (paged && cursor) query.$and = [{ $or: [
      { createdAt: { $lt: cursor.sortValue } },
      { createdAt: cursor.sortValue, id: { $lt: cursor.id } },
    ] }];
    const dbQuery = NotificationModel.find(query).sort({ createdAt: -1, id: -1 });
    if (paged) dbQuery.limit(limit + 1);
    records = await dbQuery.lean();
  } else {
    records = notifications.filter((n) =>
      n.recipientId === authUser.id && (!type || n.type === type) &&
      (read === undefined || n.read === read) &&
      (!(authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) || n.type === "verification") &&
      (!from || n.createdAt >= from) && (!to || n.createdAt <= `${to}T23:59:59.999Z`),
    ).sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
    total = records.length;
  }
  if (!paged) return res.json(records.slice(0, 100));
  const page = paginateDescending(records, limit, cursor, (record) => String(record.createdAt));
  res.json({ ...page, total, items: page.items });
});

app.post(
  "/api/notifications/:id/read",
  requireAuth as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (mongoEnabled) {
      const notification = await NotificationModel.findOne({
        id: req.params.id,
        recipientId: authUser.id,
      }).lean();
      if (!notification)
        return res.status(404).json({ error: "الإشعار غير موجود." });
      if (
        authUser.role === UserRole.DOCTOR &&
        !isDoctorApproved(authUser) &&
        notification.type !== "verification"
      ) {
        return res.status(403).json({
          error: "لا يمكنك الوصول إلى إشعارات المرضى قبل اعتماد حسابك.",
        });
      }
      const updated = await NotificationModel.findOneAndUpdate(
        { id: req.params.id, recipientId: authUser.id },
        { $set: { read: true } },
        { new: true },
      ).lean();
      if (!updated)
        return res.status(404).json({ error: "الإشعار غير موجود." });
      return res.json(updated);
    }
    const notification = notifications.find(
      (n) => n.id === req.params.id && n.recipientId === authUser.id,
    );
    if (!notification)
      return res.status(404).json({ error: "الإشعار غير موجود." });
    if (
      authUser.role === UserRole.DOCTOR &&
      !isDoctorApproved(authUser) &&
      notification.type !== "verification"
    ) {
      return res.status(403).json({
        error: "لا يمكنك الوصول إلى إشعارات المرضى قبل اعتماد حسابك.",
      });
    }
    notification.read = true;
    persistJson(notificationsFile, notifications);
    res.json(notification);
  },
);

// Get unread count
app.get(
  "/api/notifications/unread-count",
  requireAuth as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    let count = 0;
    if (mongoEnabled) {
      count = await NotificationModel.countDocuments({
        recipientId: authUser.id,
        read: false,
      });
    } else {
      count = notifications.filter(
        (n) => n.recipientId === authUser.id && !n.read,
      ).length;
    }
    res.json({ unreadCount: count });
  },
);

// Get notifications filtered by type
app.get(
  "/api/notifications/by-type/:type",
  requireAuth as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    let records: any[];
    if (mongoEnabled) {
      records = await NotificationModel.find({
        recipientId: authUser.id,
        type: req.params.type,
      })
        .sort({ createdAt: -1 })
        .lean();
    } else {
      records = notifications.filter(
        (n) => n.recipientId === authUser.id && n.type === req.params.type,
      );
    }
    res.json(records);
  },
);

// Mark all as read
app.post(
  "/api/notifications/mark-all-read",
  requireAuth as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (mongoEnabled) {
      await NotificationModel.updateMany(
        { recipientId: authUser.id, read: false },
        { $set: { read: true } },
      );
    } else {
      notifications
        .filter((n) => n.recipientId === authUser.id && !n.read)
        .forEach((n) => (n.read = true));
      try {
        persistJson(notificationsFile, notifications);
      } catch (error) {
        // ignore persist errors, in-memory state still updated
      }
    }
    res.json({ success: true });
  },
);

// ==========================================
// Dashboard Analytics Endpoint
// ==========================================

app.get(
  "/api/dashboard/stats",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  requireApprovedDoctor as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (mongoEnabled) {
      const patientQuery: Record<string, any> = {
        role: UserRole.PATIENT,
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
        ...(authUser.role === UserRole.DOCTOR ? { assignedDoctorIds: authUser.id } : {}),
      };
      const patientsForUser = await UserModel.find(patientQuery).select("id").lean();
      const scanQuery: Record<string, any> = authUser.role === UserRole.DOCTOR
        ? { patientId: { $in: patientsForUser.map((patient: any) => patient.id) } }
        : { ...(IS_PRODUCTION ? { patientId: { $nin: [...DEMO_USER_IDS] } } : {}) };
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      const weekStart = new Date(today);
      weekStart.setUTCDate(today.getUTCDate() - 6);
      const [totalScans, criticalCases, completedReports, typeRows, severityRows, weeklyRows] = await Promise.all([
        MedicalScanModel.countDocuments(scanQuery),
        MedicalScanModel.countDocuments({ ...scanQuery, "result.severity": Severity.CRITICAL }),
        MedicalScanModel.countDocuments({ ...scanQuery, status: ScanStatus.COMPLETED }),
        MedicalScanModel.aggregate([
          { $match: scanQuery },
          { $group: { _id: "$scanType", value: { $sum: 1 } } },
        ]),
        MedicalScanModel.aggregate([
          { $match: scanQuery },
          { $group: { _id: "$result.severity", value: { $sum: 1 } } },
        ]),
        MedicalScanModel.aggregate([
          { $match: { ...scanQuery, uploadedAt: { $gte: weekStart.toISOString() } } },
          { $addFields: { parsedUploadedAt: { $dateFromString: { dateString: "$uploadedAt", onError: null, onNull: null } } } },
          { $match: { parsedUploadedAt: { $ne: null } } },
          { $group: { _id: { $subtract: [{ $dayOfWeek: "$parsedUploadedAt" }, 1] }, count: { $sum: 1 } } },
        ]),
      ]);
      const weekdayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      const stats: DashboardStats = {
        totalPatients: patientsForUser.length,
        totalScans,
        criticalCases,
        completedReports,
        weeklyScans: Array.from({ length: 7 }, (_, index) => ({
          name: weekdayNames[new Date(weekStart.getTime() + index * 86400000).getUTCDay()],
          count: weeklyRows.find((row: any) => row._id === new Date(weekStart.getTime() + index * 86400000).getUTCDay())?.count || 0,
        })),
        scansByType: [
          { name: "أشعة X-Ray", value: typeRows.find((row: any) => row._id === ScanType.XRAY)?.value || 0 },
          { name: "أشعة رنين MRI", value: typeRows.find((row: any) => row._id === ScanType.MRI)?.value || 0 },
          { name: "أشعة مقطعية CT", value: typeRows.find((row: any) => row._id === ScanType.CT)?.value || 0 },
        ],
        severityDistribution: [
          { name: "سليم (Normal)", value: severityRows.find((row: any) => row._id === Severity.NORMAL)?.value || 0 },
          { name: "خفيف (Mild)", value: severityRows.find((row: any) => row._id === Severity.MILD)?.value || 0 },
          { name: "متوسط (Moderate)", value: severityRows.find((row: any) => row._id === Severity.MODERATE)?.value || 0 },
          { name: "حرِج (Critical)", value: severityRows.find((row: any) => row._id === Severity.CRITICAL)?.value || 0 },
        ],
      };
      return res.json(stats);
    }
    let sourceScans = scans;
    let sourceUsers = users;
    if (mongoEnabled) {
      sourceScans = (await MedicalScanModel.find().lean()) as any;
      sourceUsers = (await UserModel.find().lean()) as any;
    }
    if (authUser.role === UserRole.DOCTOR) {
      sourceScans = sourceScans.filter((scan: any) =>
        isScanAccessibleToDoctor(authUser, scan),
      );
    }
    if (IS_PRODUCTION) {
      sourceUsers = sourceUsers.filter((user) => !DEMO_USER_IDS.has(user.id));
    }
    const patientsForUser =
      authUser.role === UserRole.DOCTOR
        ? await findAssignedPatients(authUser)
        : sourceUsers.filter((u) => u.role === UserRole.PATIENT);
    const patientIds = new Set(patientsForUser.map((patient) => patient.id));
    if (authUser.role === UserRole.DOCTOR) {
      sourceScans = sourceScans.filter((scan) =>
        patientIds.has(scan.patientId),
      );
    }
    const totalPatients = patientsForUser.length;
    const totalScans = sourceScans.length;
    const criticalCases = sourceScans.filter(
      (s) => s.result?.severity === Severity.CRITICAL,
    ).length;
    const completedReports = sourceScans.filter(
      (s) => s.status === ScanStatus.COMPLETED,
    ).length;

    const weekdayNames = [
      "الأحد",
      "الإثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
      "السبت",
    ];
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const weeklyScans = Array.from({ length: 7 }, (_, index) => {
      const start = new Date(today);
      start.setUTCDate(today.getUTCDate() - 6 + index);
      const end = new Date(start);
      end.setUTCDate(start.getUTCDate() + 1);
      return {
        name: weekdayNames[start.getUTCDay()],
        count: sourceScans.filter((scan) => {
          const uploadedAt = new Date(scan.uploadedAt);
          return (
            !Number.isNaN(uploadedAt.getTime()) &&
            uploadedAt >= start &&
            uploadedAt < end
          );
        }).length,
      };
    });

    const scansByType = [
      {
        name: "أشعة X-Ray",
        value: sourceScans.filter((s) => s.scanType === ScanType.XRAY).length,
      },
      {
        name: "أشعة رنين MRI",
        value: sourceScans.filter((s) => s.scanType === ScanType.MRI).length,
      },
      {
        name: "أشعة مقطعية CT",
        value: sourceScans.filter((s) => s.scanType === ScanType.CT).length,
      },
    ];

    const severityDistribution = [
      {
        name: "سليم (Normal)",
        value: sourceScans.filter((s) => s.result?.severity === Severity.NORMAL)
          .length,
      },
      {
        name: "خفيف (Mild)",
        value: sourceScans.filter((s) => s.result?.severity === Severity.MILD)
          .length,
      },
      {
        name: "متوسط (Moderate)",
        value: sourceScans.filter(
          (s) => s.result?.severity === Severity.MODERATE,
        ).length,
      },
      {
        name: "حرِج (Critical)",
        value: sourceScans.filter(
          (s) => s.result?.severity === Severity.CRITICAL,
        ).length,
      },
    ];

    const stats: DashboardStats = {
      totalPatients,
      totalScans,
      criticalCases,
      completedReports,
      weeklyScans,
      scansByType,
      severityDistribution,
    };

    res.json(stats);
  },
);

// ==========================================
// Patient and Scan Management
// ==========================================

app.get(
  "/api/patients",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  requireApprovedDoctor as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
    const limit = listLimit(req.query.limit, 20);
    const cursor = readListCursor(req.query.cursor);
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const from = typeof req.query.from === "string" ? req.query.from : "";
    const to = typeof req.query.to === "string" ? req.query.to : "";
    let patientUsers: any[];
    let total = 0;
    if (mongoEnabled) {
      const query: Record<string, any> = {
        role: UserRole.PATIENT,
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
      };
      if (authUser.role === UserRole.DOCTOR) query.assignedDoctorIds = authUser.id;
      if (search) {
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        query.$or = [
          { name: { $regex: escaped, $options: "i" } },
          { email: { $regex: escaped, $options: "i" } },
          { id: { $regex: escaped, $options: "i" } },
        ];
      }
      if (from || to) query.createdAt = { ...(from ? { $gte: new Date(from) } : {}), ...(to ? { $lte: new Date(`${to}T23:59:59.999Z`) } : {}) };
      total = await UserModel.countDocuments(query);
      if (paged && cursor) query.id = { ...(query.id || {}), $lt: cursor.id };
      const dbQuery = UserModel.find(query).sort({ id: -1 });
      if (paged) dbQuery.limit(limit + 1);
      patientUsers = await dbQuery.lean();
    } else {
      patientUsers = (await findAssignedPatients(authUser)).filter((patient) => {
        const haystack = `${patient.name || ""} ${patient.email || ""} ${patient.id || ""}`.toLowerCase();
        if (search && !haystack.includes(search.toLowerCase())) return false;
        const createdAt = new Date(patient.createdAt || 0).getTime();
        if (from && createdAt < new Date(from).getTime()) return false;
        if (to && createdAt > new Date(`${to}T23:59:59.999Z`).getTime()) return false;
        return true;
      }).sort((a, b) => String(b.id).localeCompare(String(a.id)));
      total = patientUsers.length;
    }
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "patient.list.read",
        "patient",
        "assigned",
      ))
    )
      return;
    if (!paged) return res.json(patientUsers.map(publicUser));
    const page = paginateDescending(patientUsers, limit, cursor, (patient) => String(patient.id));
    res.json({ ...page, total, items: page.items.map(publicUser) });
  },
);

app.patch("/api/patients/:id", requireAuth as any, async (req, res) => {
  const { id } = req.params;
  const { name, age, gender, phone, avatarUrl } = req.body || {};
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (
    authUser.role !== UserRole.ADMIN &&
    !(authUser.role === UserRole.PATIENT && authUser.id === id) &&
    !(
      authUser.role === UserRole.DOCTOR &&
      (await hasPatientAccess(authUser, id))
    )
  ) {
    return res.status(403).json({ error: "لا يمكنك تعديل بيانات هذا المريض." });
  }

  if (mongoEnabled) {
    const updates: Record<string, unknown> = {};
    if (name !== undefined) updates.name = name;
    if (age !== undefined) updates.age = Number(age);
    if (gender !== undefined) updates.gender = gender;
    if (phone !== undefined) updates.phone = phone;
    if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;
    const updated = await UserModel.findOneAndUpdate(
      { id, role: UserRole.PATIENT },
      { $set: updates },
      { new: true },
    ).lean();
    if (!updated) return res.status(404).json({ error: "المريض غير موجود" });
    const scanUpdates: Record<string, unknown> = {};
    if (name !== undefined) scanUpdates.patientName = name;
    if (age !== undefined) scanUpdates.patientAge = Number(age);
    if (gender !== undefined) scanUpdates.patientGender = gender;
    if (Object.keys(scanUpdates).length) {
      await MedicalScanModel.updateMany(
        { patientId: id },
        { $set: scanUpdates },
      );
    }
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "patient.update",
        "patient",
        id,
      ))
    )
      return;
    return res.json(publicUser(updated));
  }
  const user = users.find((u) => u.id === id && u.role === UserRole.PATIENT);
  if (!user) return res.status(404).json({ error: "المريض غير موجود" });
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = Number(age) || user.age;
  if (gender !== undefined) user.gender = gender;
  if (phone !== undefined) user.phone = phone;
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
  for (const scan of scans.filter((item) => item.patientId === id)) {
    if (name !== undefined) scan.patientName = name;
    if (age !== undefined) scan.patientAge = Number(age) || scan.patientAge;
    if (gender !== undefined) scan.patientGender = gender;
  }
  persistJson(usersFile, users);
  persistJson(scansFile, scans);
  if (
    !(await auditChangeOrRespond(
      req,
      res,
      authUser,
      "patient.update",
      "patient",
      id,
    ))
  )
    return;
  res.json(publicUser(user));
});

app.post(
  "/api/patients/:id/doctor-selection",
  requireAuth as any,
  requireRoles(UserRole.PATIENT) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.id !== req.params.id) {
      return res.status(403).json({ error: "يمكن للمريض اختيار طبيب لحسابه فقط." });
    }
    const doctorId = String(req.body?.doctorId || "").trim();
    const doctor = await findUserById(doctorId);
    if (!doctor || !isDoctorApproved(doctor)) {
      return res.status(400).json({ error: "الطبيب غير متاح أو لم يعتمد المشرف طلبه." });
    }
    if (mongoEnabled) {
      const updated = await UserModel.findOneAndUpdate(
        { id: authUser.id, role: UserRole.PATIENT },
        { $addToSet: { assignedDoctorIds: doctorId } },
        { new: true },
      ).select("id assignedDoctorIds").lean();
      if (!updated) return res.status(404).json({ error: "حساب المريض غير موجود." });
      return res.json({ assignedDoctorIds: updated.assignedDoctorIds || [] });
    }
    const patient = users.find((user) => user.id === authUser.id && user.role === UserRole.PATIENT);
    if (!patient) return res.status(404).json({ error: "حساب المريض غير موجود." });
    patient.assignedDoctorIds = [...new Set([...(patient.assignedDoctorIds || []), doctorId])];
    persistJson(usersFile, users);
    return res.json({ assignedDoctorIds: patient.assignedDoctorIds });
  },
);

app.patch(
  "/api/patients/:id/assignments",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const assignedDoctorIds = req.body?.assignedDoctorIds;
    if (
      !Array.isArray(assignedDoctorIds) ||
      assignedDoctorIds.some(
        (id: unknown) => typeof id !== "string" || !id.trim(),
      )
    ) {
      return res
        .status(400)
        .json({ error: "قائمة معرفات الأطباء المعينين غير صالحة." });
    }
    const uniqueDoctorIds = [
      ...new Set(assignedDoctorIds.map((id: string) => id.trim())),
    ];
    const doctors = mongoEnabled
      ? await UserModel.find({
          id: { $in: uniqueDoctorIds },
          role: UserRole.DOCTOR,
        })
          .select("id")
          .lean()
      : users.filter(
          (user) =>
            user.role === UserRole.DOCTOR && uniqueDoctorIds.includes(user.id),
        );
    if (doctors.length !== uniqueDoctorIds.length) {
      return res
        .status(400)
        .json({ error: "تتضمن القائمة طبيباً غير موجود أو غير صالح." });
    }
    if (mongoEnabled) {
      const updated = await UserModel.findOneAndUpdate(
        { id: req.params.id, role: UserRole.PATIENT },
        { $set: { assignedDoctorIds: uniqueDoctorIds } },
        { new: true },
      ).lean();
      if (!updated) return res.status(404).json({ error: "المريض غير موجود." });
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "patient.assignments.update",
          "patient",
          updated.id,
        ))
      )
        return;
      return res.json({
        id: updated.id,
        assignedDoctorIds: updated.assignedDoctorIds || [],
      });
    }
    const patient = users.find(
      (user) => user.id === req.params.id && user.role === UserRole.PATIENT,
    ) as any;
    if (!patient) return res.status(404).json({ error: "المريض غير موجود." });
    patient.assignedDoctorIds = uniqueDoctorIds;
    persistJson(usersFile, users);
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "patient.assignments.update",
        "patient",
        patient.id,
      ))
    )
      return;
    res.json({ id: patient.id, assignedDoctorIds: patient.assignedDoctorIds });
  },
);

async function scansWithDiagnosisReviews(scanRecords: any[]) {
  if (scanRecords.length === 0) return [];
  const scanIds = scanRecords.map((scan) => scan.id);
  const reviews: DiagnosisReview[] = mongoEnabled
    ? ((await DiagnosisReviewModel.find({ scanId: { $in: scanIds } })
        .sort({ reviewedAt: -1 })
        .lean()) as any)
    : diagnosisReviews.filter((review) => scanIds.includes(review.scanId));
  
  // T2.3: Inject signed URLs into scans
  const scansWithReviews = scanRecords.map((scan) => attachDiagnosisReviews(scan, reviews));
  return await injectScanUrlsArray(scansWithReviews);
}

async function nextDiagnosisReviewTimestamp(scanId: string): Promise<string> {
  const previous = mongoEnabled
    ? await DiagnosisReviewModel.findOne({ scanId })
        .sort({ reviewedAt: -1 })
        .select("reviewedAt")
        .lean()
    : diagnosisReviews
        .filter((review) => review.scanId === scanId)
        .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt))[0];
  const previousTime = previous?.reviewedAt
    ? new Date(previous.reviewedAt).getTime()
    : 0;
  return new Date(Math.max(Date.now(), previousTime + 1)).toISOString();
}

app.get("/api/scans", requireAuth as any, async (req, res) => {
  const requestedPatientId =
    typeof req.query.patientId === "string" ? req.query.patientId : undefined;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({
      error: "حسابك الطبي قيد المراجعة ولا يملك صلاحية عرض الفحوصات.",
    });
  }
  if (
    authUser.role === UserRole.PATIENT &&
    requestedPatientId &&
    requestedPatientId !== authUser.id
  ) {
    return res.status(403).json({ error: "لا يمكنك عرض فحوصات مريض آخر." });
  }
  let allowedPatientIds: Set<string> | null = null;
  if (authUser.role === UserRole.DOCTOR) {
    allowedPatientIds = new Set(
      (await findAssignedPatients(authUser)).map((patient) => patient.id),
    );
    if (requestedPatientId && !allowedPatientIds.has(requestedPatientId)) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية الوصول إلى سجلات هذا المريض." });
    }
  }
  const effectivePatientId =
    authUser.role === UserRole.PATIENT ? authUser.id : requestedPatientId;
  const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
  const limit = listLimit(req.query.limit, 20);
  const cursor = readListCursor(req.query.cursor);
  const severity = typeof req.query.severity === "string" ? req.query.severity : "";
  const requestedSpecialty = typeof req.query.specialty === "string" ? req.query.specialty : "";
  const requestedStatus = typeof req.query.status === "string" ? req.query.status : "";
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const from = typeof req.query.from === "string" ? req.query.from : "";
  const to = typeof req.query.to === "string" ? req.query.to : "";
  const matchesFilters = (scan: any) => {
    if (severity && scan.result?.severity !== severity) return false;
    if (requestedSpecialty && scan.specialty !== requestedSpecialty) return false;
    if (requestedStatus && scan.approvalStatus !== requestedStatus && scan.status !== requestedStatus) return false;
    if (search && !`${scan.patientName || ""} ${scan.id || ""} ${scan.scanType || ""}`.toLowerCase().includes(search.toLowerCase())) return false;
    const date = String(scan.uploadedAt || "");
    if (from && date < from) return false;
    if (to && date > `${to}T23:59:59.999Z`) return false;
    return true;
  };
  let sourceScans: any[];
  let total = 0;
  if (mongoEnabled) {
    const query: Record<string, unknown> = {};
    if (effectivePatientId) query.patientId = effectivePatientId;
    else if (allowedPatientIds)
      query.patientId = { $in: [...allowedPatientIds] };
    if (severity) query["result.severity"] = severity;
    if (requestedSpecialty) query.specialty = requestedSpecialty;
    if (requestedStatus) query.$or = [{ approvalStatus: requestedStatus }, { status: requestedStatus }];
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$and = [...((query.$and as any[]) || []), { $or: [
        { patientName: { $regex: escaped, $options: "i" } },
        { id: { $regex: escaped, $options: "i" } },
        { scanType: { $regex: escaped, $options: "i" } },
      ] }];
    }
    if (from || to) query.uploadedAt = { ...(from ? { $gte: from } : {}), ...(to ? { $lte: `${to}T23:59:59.999Z` } : {}) };
    const countQuery = { ...query, $and: [...((query.$and as any[]) || [])] };
    if (paged && cursor) {
      query.$and = [...((query.$and as any[]) || []), { $or: [
        { uploadedAt: { $lt: cursor.sortValue } },
        { uploadedAt: cursor.sortValue, id: { $lt: cursor.id } },
      ] }];
    }
    total = await MedicalScanModel.countDocuments(countQuery);
    const dbQuery = MedicalScanModel.find(query).sort({ uploadedAt: -1, id: -1 });
    if (paged) dbQuery.limit(limit + 1);
    sourceScans = (await dbQuery.lean()) as any[];
  } else {
    sourceScans = scans.filter(
      (scan) =>
        (!effectivePatientId || scan.patientId === effectivePatientId) &&
        (!allowedPatientIds || allowedPatientIds.has(scan.patientId)) && matchesFilters(scan),
    );
    total = sourceScans.length;
  }
  const specialtyFiltered =
    authUser.role === UserRole.DOCTOR
      ? sourceScans.filter((scan) => isScanAccessibleToDoctor(authUser, scan))
      : sourceScans;
  const sorted = [...specialtyFiltered].filter(matchesFilters).sort((a, b) =>
    String(b.uploadedAt).localeCompare(String(a.uploadedAt)) || String(b.id).localeCompare(String(a.id)),
  );
  if (
    !(await auditChangeOrRespond(
      req,
      res,
      authUser,
      "scan.list.read",
      "examination",
      effectivePatientId || "accessible",
    ))
  )
    return;
  if (!paged) return res.json(await scansWithDiagnosisReviews(sorted));
  const page = mongoEnabled
    ? { items: sorted.slice(0, limit), hasMore: sorted.length > limit, nextCursor: sorted.length > limit ? makeListCursor(String(sorted[limit - 1]?.uploadedAt), String(sorted[limit - 1]?.id)) : null }
    : paginateDescending(sorted, limit, cursor, (scan) => String(scan.uploadedAt));
  res.json({ ...page, total, items: await scansWithDiagnosisReviews(page.items) });
});

app.delete(
  "/api/scans/:id",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN, UserRole.PATIENT) as any,
  async (req, res) => {
    const { id } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (
      authUser.role === UserRole.DOCTOR &&
      authUser.verificationStatus !== "approved"
    ) {
      return res
        .status(403)
        .json({ error: "حسابك الطبي غير معتمد ولا يملك صلاحية الحذف." });
    }
    const scan = mongoEnabled
      ? ((await MedicalScanModel.findOne({ id }).lean()) as any)
      : scans.find((item) => item.id === id);
    if (!scan) return res.status(404).json({ error: "الفحص غير موجود" });
    if (!(await hasPatientAccess(authUser, scan.patientId))) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية الوصول إلى هذا الفحص." });
    }
    if (authUser.role === UserRole.DOCTOR && !isScanAccessibleToDoctor(authUser, scan)) {
      return res.status(403).json({ error: "هذا الفحص خارج تخصصك المعتمد." });
    }
    if (mongoEnabled) {
      const deleted = await MedicalScanModel.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ error: "الفحص غير موجود" });
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "scan.delete",
          "examination",
          id,
        ))
      )
        return;
      return res.json({ success: true, message: "تم حذف الفحص بنجاح" });
    }
    const index = scans.findIndex((s) => s.id === id);
    if (index !== -1) {
      scans.splice(index, 1);
      persistJson(scansFile, scans);
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "scan.delete",
          "examination",
          id,
        ))
      )
        return;
      return res.json({ success: true, message: "تم حذف الفحص بنجاح" });
    }
    res.status(404).json({ error: "الفحص غير موجود" });
  },
);

app.put(
  "/api/scans/:id/diagnosis",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR) as any,
  requireApprovedDoctor as any,
  async (req, res) => {
    const { id } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const existingScan = mongoEnabled
      ? ((await MedicalScanModel.findOne({ id }).lean()) as any)
      : scans.find((item) => item.id === id) || (() => {
          try {
            if (!fs.existsSync(scansFile)) return undefined;
            const storedScans = JSON.parse(fs.readFileSync(scansFile, "utf8"));
            return Array.isArray(storedScans)
              ? storedScans.find((item: any) => item.id === id)
              : undefined;
          } catch {
            return undefined;
          }
        })();
    if (!existingScan)
      return res.status(404).json({ error: "الفحص غير موجود" });
    if (!(await hasPatientAccess(authUser, existingScan.patientId))) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية مراجعة هذا الفحص." });
    }
    if (!isScanAccessibleToDoctor(authUser, existingScan)) {
      return res.status(403).json({ error: "هذا الفحص خارج تخصصك المعتمد." });
    }
    const {
      diagnosis,
      confidence,
      normalConfidence,
      reportArabic,
      findings,
      recommendedSpecialty,
      severity,
      recommendations,
      approvalStatus,
      medicalObservations,
      doctorNotes,
      additionalTests,
      prescriptionReference,
      version: clientVersion,
    } = req.body || {};
    const reviewStatus =
      approvalStatus === undefined ? "approved" : approvalStatus;
    // 3B.6 Optimistic concurrency: reject if the scan was edited since the client fetched it
    const currentVersion = existingScan?.version ?? 1;
    if (clientVersion !== undefined && clientVersion !== currentVersion) {
      return res.status(409).json({
        error: "تم تعديل الفحص من قبل مستخدم آخر. يرجى إعادة تحميل الصفحة والمحاولة مرة أخرى.",
      });
    }
    const confidenceValue = Number(confidence);
    const normalConfidenceValue = Number(normalConfidence);
    if (
      typeof diagnosis !== "string" ||
      !diagnosis.trim() ||
      typeof reportArabic !== "string" ||
      !Number.isFinite(confidenceValue) ||
      confidenceValue < 0 ||
      confidenceValue > 100 ||
      !Number.isFinite(normalConfidenceValue) ||
      normalConfidenceValue < 0 ||
      normalConfidenceValue > 100 ||
      confidenceValue + normalConfidenceValue > 100 ||
      !Array.isArray(findings) ||
      !Array.isArray(recommendations) ||
      typeof recommendedSpecialty !== "string" ||
      !Object.values(Severity).includes(severity as Severity) ||
      (reviewStatus !== "approved" &&
        reviewStatus !== "rejected" &&
        reviewStatus !== "additional_information_required")
    ) {
      return res
        .status(400)
        .json({ error: "بيانات مراجعة التشخيص غير صالحة." });
    }
    const result: DiagnosticResult = {
      diagnosis: diagnosis.trim(),
      confidence: confidenceValue,
      normalConfidence: normalConfidenceValue,
      reportArabic,
      findings,
      recommendedSpecialty,
      severity: severity as Severity,
      recommendations,
    };
    const review: DiagnosisReview = {
      id: newId("review"),
      scanId: existingScan.id,
      patientId: existingScan.patientId,
      reviewerId: authUser.id,
      reviewerName: authUser.name,
      status: reviewStatus,
      result,
      medicalObservations:
        typeof medicalObservations === "string"
          ? medicalObservations.trim()
          : undefined,
      doctorNotes:
        typeof doctorNotes === "string" ? doctorNotes.trim() : undefined,
      additionalTests: Array.isArray(additionalTests)
        ? additionalTests
        : undefined,
      prescriptionReference:
        typeof prescriptionReference === "string"
          ? prescriptionReference.trim()
          : undefined,
      reviewedAt: await nextDiagnosisReviewTimestamp(existingScan.id),
    };

    try {
      if (mongoEnabled) {
        await DiagnosisReviewModel.create(review);
        // Increment scan version for optimistic concurrency
        await MedicalScanModel.updateOne(
          { id: existingScan.id },
          { $set: { version: currentVersion + 1 } }
        );
      } else {
        diagnosisReviews.push(review);
        persistJson(diagnosisReviewsFile, diagnosisReviews);
        // Increment scan version for optimistic concurrency (in-memory mode)
        const scanIdx = scans.findIndex((item) => item.id === existingScan.id);
        if (scanIdx !== -1) {
          scans[scanIdx].version = currentVersion + 1;
          persistJson(scansFile, scans);
        }
      }

      // Determine physician's specialty for notification details
      const physicianSpecialty =
        authUser.specialty || authUser.specialtyLabel || "";

      // Build detailed message with physician review information
      let detailedMessage = `${authUser.name} ${reviewStatus === "approved" ? "اعتمد التقرير الطبي" : "رفض التقرير الأولي"} للتشخيص: ${result.diagnosis}.`;

      // Add observations and notes if available
      if (review.medicalObservations) {
        detailedMessage += ` ملاحظات الطبيب: ${review.medicalObservations}.`;
      }
      if (review.doctorNotes) {
        detailedMessage += ` ملاحظات إضافية: ${review.doctorNotes}.`;
      }
      if (result.recommendations && result.recommendations.length > 0) {
        detailedMessage += ` التوصيات: ${result.recommendations.join(" | ")}.`;
      }
      if (review.additionalTests && review.additionalTests.length > 0) {
        detailedMessage += ` فحوصات إضافية مطلوبة: ${review.additionalTests.join(", ")}.`;
      }
      if (review.prescriptionReference) {
        detailedMessage += ` مرجع وصفة: ${review.prescriptionReference}.`;
      }

      // Create notification for the patient with full review details
      await createNotification(existingScan.patientId, {
        type:
          reviewStatus === "additional_information_required"
            ? "scan_additional_info_required"
            : "scan_reviewed",
        eventKey: `${review.id}:patient`,
        title:
          reviewStatus === "approved"
            ? "تم اعتماد تقريرك الطبي"
            : "تم رفض التقرير الأولي",
        message: detailedMessage,
        patientId: existingScan.patientId,
        doctorId: authUser.id,
        scanId: existingScan.id,
        diagnosisReviewId: review.id,
        relatedEntity: "report",
        relatedId: existingScan.id,
        details: {
          doctorName: authUser.name,
          doctorSpecialty: physicianSpecialty,
          originalDiagnosis: result.diagnosis,
          physicianDecision: reviewStatus,
          medicalObservations: review.medicalObservations,
          doctorNotes: review.doctorNotes,
          recommendations: result.recommendations,
          additionalTests: review.additionalTests,
          prescriptionReference: review.prescriptionReference,
          reviewDate: review.reviewedAt,
        },
      });
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "diagnosis.review",
          "report",
          existingScan.id,
        ))
      )
        return;

      const history: DiagnosisReview[] = mongoEnabled
        ? ((await DiagnosisReviewModel.find({ scanId: existingScan.id })
            .sort({ reviewedAt: -1 })
            .lean()) as any)
        : diagnosisReviews.filter((item) => item.scanId === existingScan.id);
      // Return saved review and updated examination review status
      // Do NOT create notifications in Stage 1 (per requirements)
      return res.json(attachDiagnosisReviews(existingScan, history));
    } catch (error) {
      console.error("Diagnosis review could not be saved:", error);
      return res.status(500).json({ error: "تعذر حفظ مراجعة التشخيص." });
    }
  },
);

// ==========================================
// Scan Diagnosis via Gemini AI API
// ==========================================

function parseDataUrl(
  imageUrl: string,
): { mimeType: string; base64Data: string } | null {
  const match = imageUrl.match(/^data:(.+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], base64Data: match[2] };
}

async function loadImageForGemini(
  imageUrl: string,
): Promise<{ mimeType: string; base64Data: string }> {
  // Fix: SSRF protection - only allow data: URLs (files uploaded by user)
  // Reject any external URLs that could access internal services
  if (!imageUrl.startsWith("data:")) {
    throw new Error(
      "تحليل الصور مدعوم فقط للملفات المرفوعة (data URLs). لا يُسمح بعناوين URL الخارجية لمنع هجمات SSRF.",
    );
  }
  const parsed = parseDataUrl(imageUrl);
  if (!parsed) throw new Error("صيغة الملف المرفوع غير صالحة.");
  return parsed;
}

function normalizeApiScanType(value: string | undefined): string {
  const normalized = (value || "").trim().toUpperCase();
  // Fix: Handle "CT SCAN" -> "CT" (client sends "CT Scan", normalizes to "CT SCAN")
  if (
    normalized === "CT SCAN" ||
    normalized === "CT-SCAN" ||
    normalized === "CT"
  )
    return "CT";
  if (normalized === "X-RAY" || normalized === "XRAY") return "XRAY";
  if (normalized === "MRI") return "MRI";
  if (normalized === "LAB-ANALYSIS" || normalized === "LAB_ANALYSIS")
    return "LAB_ANALYSIS";
  return normalized || "UNKNOWN";
}

function mapDetectedTypeToScanType(
  value: string,
  fallback: ScanType,
): ScanType {
  const normalized = normalizeApiScanType(value);
  if (normalized === "XRAY") return ScanType.XRAY;
  if (normalized === "MRI") return ScanType.MRI;
  if (normalized === "CT") return ScanType.CT;
  return fallback;
}

app.post(
  "/api/scans/raw",
  uploadLimiter,
  express.json({ limit: "25mb" }),
  requireAuth as any,
  async (req, res) => {
    const { patientId, scanType, imageUrl, specialty } = req.body || {};
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إنشاء الفحوصات.",
      });
    }

    if (!patientId || !scanType || !imageUrl) {
      return res
        .status(400)
        .json({ error: "معلومات الملف ناقصة، يرجى اختيار ملف وتحديد نوعه." });
    }

    // T3.4: Validate image upload with magic bytes
    const validation = await validateImageUpload(imageUrl, 10);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    if (
      typeof specialty !== "string" ||
      !(SPECIALTY_KEYS as readonly string[]).includes(specialty)
    ) {
      return res.status(400).json({ error: "يجب اختيار تخصص صحيح للملف." });
    }

    if (
      (authUser.role !== UserRole.PATIENT &&
        authUser.role !== UserRole.DOCTOR) ||
      !(await hasPatientAccess(authUser, patientId))
    ) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية حفظ ملف لهذا المريض." });
    }

    const patient = await findUserById(patientId);
    if (!patient || patient.role !== UserRole.PATIENT) {
      return res.status(404).json({ error: "المريض غير موجود." });
    }

    // T2.3: Parse and store file in object storage
    const parsedData = parseStoredDataUrl(imageUrl);
    if (!parsedData) {
      return res.status(400).json({ error: "صيغة الملف غير صحيحة." });
    }

    const { buffer, mimeType } = parsedData;
    const extension = getExtensionFromMimeType(mimeType);
    const storageKey = generateStorageKey("scans", extension);

    // Store file in object storage
    const storage = getStorage();
    await storage.put(storageKey, buffer, mimeType);

    const newScan: MedicalScan = {
      id: newId("scan"),
      patientId: patient.id,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      doctorName: authUser.role === UserRole.DOCTOR ? authUser.name : undefined,
      scanType: scanType as ScanType,
      specialty,
      imageUrl: "",
      // T2.3: Store storage metadata instead of base64
      storageKey,
      mimeType,
      fileSize: buffer.length,
      uploadedAt: new Date().toISOString(),
      status: ScanStatus.PENDING,
      kind:
        scanType === ScanType.XRAY ||
        scanType === ScanType.MRI ||
        scanType === ScanType.CT
          ? "xray"
          : "lab",
      approvalStatus: "pending",
    };

    // Save the scan first
    if (mongoEnabled) {
      await MedicalScanModel.create(newScan);
    } else {
      scans.unshift(newScan);
      persistJson(scansFile, scans);
    }

    // Then notify the assigned doctor about the new scan
    try {
      const assignedDoctorIds: string[] = patient.assignedDoctorIds || [];
      const recipientDoctorId = assignedDoctorIds[0]; // Notify first assigned doctor
      if (recipientDoctorId) {
        await createNotification(recipientDoctorId, {
          type: "upload",
          title: "تم رفع فحص جديد",
          message: `تم رفع فحص ${newScan.scanType} جديد للمريض ${patient.name} بانتظار المراجعة.`,
          patientId: patient.id,
          doctorId: authUser.id,
          scanId: newScan.id,
          relatedEntity: "examination",
          relatedId: newScan.id,
          eventKey: `${newScan.id}:doctor:${recipientDoctorId}`,
          details: {
            scanType: newScan.scanType,
            patientName: patient.name,
          },
        });
      }
    } catch (error) {
      console.error("Failed to create scan notification:", error);
    }

    await createAuditLog(
      req,
      authUser,
      "scan.manual_upload",
      "examination",
      newScan.id,
    );
    
    // T2.3: Return the scan with signed URL for immediate display
    const signedUrl = await storage.getSignedUrl(storageKey, 3600);
    res.status(201).json({
      ...newScan,
      imageUrl: signedUrl, // Frontend expects imageUrl field
    });
  },
);

app.post(
  "/api/diagnose",
  requireAuth as any,
  diagnoseLimiter,
  async (req, res) => {
    const { patientId, scanType, imageUrl, specialty } = req.body || {};
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إنشاء التشخيصات.",
      });
    }

    // Step 1.10: Check for AI analysis consent
    const targetUserId =
      authUser.role === UserRole.PATIENT ? authUser.id : patientId;
    if (targetUserId && !(await hasUserConsent(targetUserId, "ai_analysis"))) {
      return res.status(403).json({
        error:
          "يجب الموافقة على سياسة الخصوصية واستخدام الذكاء الاصطناعي قبل رفع الفحوصات.",
        consentRequired: true,
        consentType: "ai_analysis",
      });
    }

    if (!patientId || !scanType || !imageUrl) {
      return res.status(400).json({
        error:
          "معلومات الفحص ناقصة، يرجى تزويد معرف المريض، ونوع الأشعة والملف المرفوع.",
      });
    }
    if (
      typeof specialty !== "string" ||
      !(SPECIALTY_KEYS as readonly string[]).includes(specialty)
    ) {
      return res
        .status(400)
        .json({ error: "يجب اختيار تخصص صحيح للأشعة أو التحليل." });
    }

    if (
      (authUser.role !== UserRole.PATIENT &&
        authUser.role !== UserRole.DOCTOR) ||
      !(await hasPatientAccess(authUser, patientId))
    ) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية إنشاء فحص لهذا المريض." });
    }

    const patient = await findUserById(patientId);
    if (!patient || patient.role !== UserRole.PATIENT) {
      return res.status(404).json({ error: "المريض غير موجود." });
    }

    const declaredType = scanType as ScanType;
    const declaredTypeKey = normalizeApiScanType(String(scanType));
    if (!ai) {
      return res.status(503).json({
        error:
          "خدمة التحليل الطبي غير متاحة حالياً. لا يتم إنشاء تشخيص عند غياب Gemini.",
      });
    }

    let analysisGenerated = false;
    try {
      const scanId = newId("scan");
      let imagePayload: { mimeType: string; base64Data: string };
      try {
        imagePayload = await loadImageForGemini(imageUrl);
      } catch (imageError: any) {
        console.error("Image loading failed:", imageError);
        return res.status(400).json({
          error: imageError.message || "تعذر تحميل الصورة المطلوب تحليلها.",
        });
      }

      const promptText = `أنت نظام ذكاء اصطناعي لإنتاج تقييم طبي أولي للصورة المرفقة، وليس طبيباً ولا تصدر تشخيصاً نهائياً.

الصورة المرفقة قد تكون واحدة من: أشعة سينية (X-Ray)، أشعة مقطعية (CT)، رنين مغناطيسي (MRI)، أو صورة تحليل مخبري/دم (Lab Analysis). قد تكون أيضاً غير طبية إطلاقاً.

نفّذ الخطوات التالية بالترتيب:
1. انظر إلى الصورة فعلياً وحدد نوعها الحقيقي في الحقل "detectedType". لا تفترض أن النوع المُرسل من الواجهة صحيح.
2. إن كانت الصورة غير طبية أو غير واضحة بما يكفي للتحليل، أعد "detectedType" بقيمة "UNKNOWN". لا تخمّن تشخيصاً أو درجة ثقة.
3. ابنِ التشخيص والنتائج فقط على المحتوى الظاهر فعلياً في الصورة.
4. لا تضع حقولاً افتراضية أو تخمينية إذا لم تستطع استنتاجها من الصورة؛ أعد JSON غير مكتمل بدلاً من اختلاقها.
5. أرجع إجابتك بصيغة JSON صِرفة فقط، بالمفاتيح التالية بالضبط. قيمتا confidence وnormalConfidence يجب أن تكونا تقديرين صريحين من النموذج بين 0 و100 ومجموعهما لا يتجاوز 100. هما تقديران غير معايرين ولا يمثلان دقة سريرية مثبتة.

{
  "detectedType": "XRAY" | "CT" | "MRI" | "LAB_ANALYSIS" | "UNKNOWN",
  "diagnosis": "تقييم أولي موجز بالعربية",
  "confidence": number,
  "normalConfidence": number,
  "severity": "NORMAL" | "MILD" | "MODERATE" | "CRITICAL",
  "findings": ["ملاحظة 1", "ملاحظة 2"],
  "recommendations": ["توصية 1", "توصية 2"],
  "recommendedSpecialty": "التخصص الطبي المناسب بالعربية",
  "reportArabic": "فقرة سريرية كاملة تشرح التشخيص والأسباب"
}

بيانات المريض (للسياق فقط): الاسم: ${patient.name || "غير محدد"} — العمر: ${patient.age || "غير محدد"} — الجنس: ${patient.gender || "غير محدد"}
النوع المُرسل من الواجهة: ${declaredTypeKey || "غير محدد"}`;

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: [
          {
            role: "user",
            parts: [
              { text: promptText },
              {
                inlineData: {
                  mimeType: imagePayload.mimeType,
                  data: imagePayload.base64Data,
                },
              },
            ],
          },
        ],
        config: { responseMimeType: "application/json" },
      });
      const responseMetadata = response as any;
      const candidate = responseMetadata?.candidates?.[0];
      const rawResponseText = response.text?.trim();
      if (!rawResponseText) {
        console.error("Gemini returned no text.", {
          finishReason: candidate?.finishReason,
          promptFeedback: responseMetadata?.promptFeedback,
        });
      }
      if (!rawResponseText) {
        return res.status(502).json({
          error: "لم يُرجع Gemini تقييماً صالحاً. لم يتم حفظ نتيجة تشخيص.",
        });
      }
      let analysis: ReturnType<typeof parseGeminiAnalysis>;
      try {
        analysis = parseGeminiAnalysis(rawResponseText);
      } catch (parseError) {
        console.error("Gemini response validation failed:", {
          error:
            parseError instanceof Error
              ? parseError.message
              : String(parseError),
          finishReason: candidate?.finishReason,
          promptFeedback: responseMetadata?.promptFeedback,
          rawText: rawResponseText.slice(0, 4000),
        });
        return res.status(502).json({
          error: "تعذر التحقق من استجابة Gemini. لم يتم حفظ نتيجة تشخيص.",
        });
      }
      const { result } = analysis;
      const detectedType = analysis.detectedType;
      let typeMismatchWarning: string | undefined;

      const effectiveDetectedType = normalizeApiScanType(detectedType);
      if (effectiveDetectedType === "UNKNOWN") {
        return res.status(422).json({
          error: "لم يتمكن Gemini من تحديد فحص طبي واضح. لم يتم حفظ تشخيص.",
        });
      }
      analysisGenerated = true;
      const typeMismatch =
        effectiveDetectedType &&
        effectiveDetectedType !== "UNKNOWN" &&
        effectiveDetectedType !== declaredTypeKey;
      if (typeMismatch) {
        typeMismatchWarning = `تم اختيار "${declaredTypeKey}" من الواجهة، لكن النظام حدد أن الملف الفعلي هو "${effectiveDetectedType}" واعتمد عليه في التشخيص.`;
      }

      const effectiveScanType =
        effectiveDetectedType && effectiveDetectedType !== "UNKNOWN"
          ? mapDetectedTypeToScanType(effectiveDetectedType, declaredType)
          : declaredType;

      // T2.3: Parse and store file in object storage
      const parsedData = parseStoredDataUrl(imageUrl);
      if (!parsedData) {
        return res.status(400).json({ error: "صيغة الملف غير صحيحة." });
      }

      const { buffer, mimeType } = parsedData;
      const extension = getExtensionFromMimeType(mimeType);
      const storageKey = generateStorageKey("scans", extension);

      // Store file in object storage
      const storage = getStorage();
      await storage.put(storageKey, buffer, mimeType);

      const newScan: MedicalScan = {
        id: scanId,
        isDemoResult: false,
        patientId: patient.id,
        patientName: patient.name,
        patientAge: patient.age,
        patientGender: patient.gender,
        doctorName:
          authUser.role === UserRole.DOCTOR ? authUser.name : undefined,
        scanType: effectiveScanType,
        specialty,
        imageUrl: "",
        kind: effectiveDetectedType === "LAB_ANALYSIS" ? "lab" : "xray",
        uploadedAt: new Date().toISOString(),
        // T2.3: Store storage metadata instead of base64
        storageKey,
        mimeType,
        fileSize: buffer.length,
        status: ScanStatus.COMPLETED,
        result: result,
      };

      (newScan as any).typeMismatchWarning = typeMismatchWarning;
      (newScan as any).diagnosisSource = "gemini";
      (newScan as any).approvalStatus = "pending";

      if (mongoEnabled) {
        await MedicalScanModel.create(newScan);
      } else {
        scans.unshift(newScan);
        persistJson(scansFile, scans);
      }
      await createAuditLog(
        req,
        authUser,
        "scan.upload",
        "examination",
        newScan.id,
      );
      await createNotification(patient.id, {
        type: "upload",
        title: "تم إنشاء فحص جديد",
        message:
          "تم حفظ تقييم Gemini الأولي بانتظار مراجعة الطبيب، ولم يُعتمد كتقرير طبي بعد.",
        relatedEntity: "examination",
        relatedId: newScan.id,
        eventKey: `${newScan.id}:patient`,
      });
      const matchingDoctors = mongoEnabled
        ? await UserModel.find({ role: UserRole.DOCTOR }).lean()
        : users.filter((u) => u.role === UserRole.DOCTOR);
      for (const doctor of matchingDoctors as any[]) {
        if (
          isDoctorApproved(doctor) &&
          (patient.assignedDoctorIds || []).includes(doctor.id) &&
          matchesSpecialty(newScan.specialty, doctor.specialty)
        ) {
          await createNotification(doctor.id, {
            type: "assignment",
            title: "فحص جديد بانتظار المراجعة",
            message: `تم رفع فحص للمريض ${patient.name} ويحتاج إلى مراجعة طبية.`,
            relatedEntity: "examination",
            relatedId: newScan.id,
            eventKey: `${newScan.id}:doctor:${doctor.id}`,
          });
        }
      }
      
      // T2.3: Return the scan with signed URL for immediate display
      const signedUrl = await storage.getSignedUrl(storageKey, 3600);
      res.status(201).json({
        ...newScan,
        imageUrl: signedUrl, // Frontend expects imageUrl field
      });
    } catch (err: unknown) {
      if (analysisGenerated) {
        console.error(
          "Gemini analysis completed, but a later save or notification step failed.",
        );
        return res.status(500).json({
          error:
            "أنتج Gemini تقييماً أولياً لكن تعذر إكمال حفظه أو تسجيل تدقيقه أو إشعاراته. تحقق من سجل الفحوص قبل إعادة المحاولة.",
        });
      }
      const failure = getGeminiFailureDetails(err);
      console.error("Gemini analysis request failed:", failure.category);
      return res.status(failure.httpStatus).json({ error: failure.message });
    }
  },
);

// ==========================================
// Medical Interactive Chatbot Endpoint
// ==========================================

app.post("/api/chat", requireAuth as any, chatLimiter, async (req, res) => {
  const { messages, scanId } = req.body; // T3.5: Accept scanId instead of activeScanResult
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({
      error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية استخدام الدردشة الطبية.",
    });
  }

  if (!messages || !Array.isArray(messages)) {
    return res
      .status(400)
      .json({ error: "تاريخ الرسائل مفقود أو غير منسق بشكل صحيح." });
  }

  // T3.5: Validate messages (last 10, max 2000 chars each)
  if (messages.length > 10) {
    return res.status(400).json({ error: "يتجاوز عدد الرسائل الحد المسموح." });
  }

  for (const msg of messages) {
    if (!msg.role || !["user", "model"].includes(msg.role)) {
      return res.status(400).json({ error: "نوع رسالة غير صالح." });
    }
    if (typeof msg.text !== "string" || msg.text.length > 2000) {
      return res
        .status(400)
        .json({ error: "نص الرسالة غير صالح أو طويل جداً." });
    }
  }

  if (!ai) {
    return res.status(503).json({ error: "مساعد Gemini غير متاح حالياً." });
  }

  try {
    let contextInstruction = `أنت مساعد معلومات صحية يعمل بالذكاء الاصطناعي، ولست طبيباً ولا تعتمد التشخيصات.
أنت تتحدث مع مريضك باللغة العربية السهلة المباشرة والمريحة والدافئة جداً والمليئة بالتعاطف الصادق.
أجب عن الأسئلة العامة واشرح المعلومات بحذر، ولا تدّع أن أي تقييم أولي تشخيص معتمد.`;

    // T3.5: Load scan from server if scanId provided, verify access
    if (scanId && typeof scanId === "string") {
      const scan = mongoEnabled
        ? await MedicalScanModel.findOne({ id: scanId }).lean()
        : scans.find((s) => s.id === scanId);

      if (scan && (await hasPatientAccess(authUser, scan.patientId))) {
        const result = scan.result;
        if (result) {
          contextInstruction += `
المريض يعرض عليك حالياً تقييماً أولياً مولداً بالذكاء الاصطناعي وغير معتمد من طبيب:
- التشخيص: ${result.diagnosis}
- نسبة الثقة: ${result.confidence}%
- مستوى الخطورة: ${result.severity}
- التخصص الموصى به: ${result.recommendedSpecialty}
- التقرير: ${result.reportArabic}
- الملاحظات: ${result.findings?.join(" | ")}
- التوصيات: ${result.recommendations?.join(" | ")}`;
        }
      }
    } else {
      contextInstruction += `
لا يوجد أي فحص طبي محدد معروض عليك حالياً. أجب عن أسئلة المريض الطبية العامة بمهنية واحترافية وبشكل مبسط.`;
    }

    const historySlice = messages.slice(-10);
    const contentsPayload = historySlice.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: contentsPayload,
      config: { systemInstruction: contextInstruction },
    });

    const botReply = response.text?.trim();
    if (!botReply)
      return res.status(502).json({ error: "لم يُرجع Gemini إجابة صالحة." });
    res.json({ text: botReply });
  } catch (chatErr: unknown) {
    const failure = getGeminiFailureDetails(chatErr);
    console.error("Gemini chat request failed:", failure.category);
    res.status(failure.httpStatus).json({ error: failure.message });
  }
});

// Patient records (medical history, scans, diagnoses) - Stage 4
registerPatientRecordRoutes(app, {
  requireAuth,
  hasPatientAccess,
  isScanAccessibleToDoctor,
  findPatientById,
  listScansForPatient: async (patientId) =>
    mongoEnabled
      ? ((await MedicalScanModel.find({ patientId }).lean()) as any)
      : scans.filter((scan) => scan.patientId === patientId),
  listReviewsForScan: async (scanId) =>
    mongoEnabled
      ? ((await DiagnosisReviewModel.find({ scanId })
          .sort({ reviewedAt: -1 })
          .lean()) as any)
      : diagnosisReviews
          .filter((item) => item.scanId === scanId)
          .sort((a, b) =>
            String(b.reviewedAt).localeCompare(String(a.reviewedAt)),
          ),
  getMedicalHistory: (patient) =>
    Array.isArray(patient?.medicalHistory) ? patient.medicalHistory : [],
});

// ==========================================
// Voice Consultation Endpoints
// ==========================================

app.post("/api/calls", requireAuth as any, async (req, res) => {
  const { patientId, doctorId, audioData } = req.body;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({
      error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إجراء المحادثات.",
    });
  }

  if (!patientId || !doctorId || !audioData) {
    return res.status(400).json({ error: "بيانات المكالمة غير مكتملة." });
  }

  // Step 1.2: Verify participants before creating call
  const patient = await findPatientById(patientId);
  if (!patient) return res.status(404).json({ error: "المريض غير موجود." });

  const doctor = await findUserById(doctorId);
  if (!doctor || doctor.role !== UserRole.DOCTOR) {
    return res.status(404).json({ error: "الطبيب غير موجود." });
  }

  // Step 1.2: Verify access - both participants must have relationship
  const patientCanAccess = await canAccessPatient(authUser, patient);
  const doctorAssigned = (patient.assignedDoctorIds || []).includes(doctorId);

  const canCreateCall =
    (authUser.role === UserRole.PATIENT &&
      authUser.id === patientId &&
      doctorAssigned) ||
    (authUser.role === UserRole.DOCTOR &&
      authUser.id === doctorId &&
      patientCanAccess);

  if (!canCreateCall) {
    return res
      .status(403)
      .json({ error: "لا تملك صلاحية إنشاء هذه المكالمة." });
  }

  if (!ai) {
    return res.status(503).json({
      error: "خدمة معالجة التسجيل الصوتي عبر Gemini غير متاحة حالياً.",
    });
  }

  const newCallId = newId("call");
  let transcription: string;
  let summary: string;

  try {
    let base64Data = audioData;
    let mimeType = "audio/webm";

    if (audioData.startsWith("data:")) {
      const commaIndex = audioData.indexOf(",");
      if (commaIndex !== -1) {
        const prefix = audioData.substring(0, commaIndex);
        base64Data = audioData.substring(commaIndex + 1);
        const mimeMatch = prefix.match(/^data:([^;]+)/);
        if (mimeMatch) mimeType = mimeMatch[1];
      }
    }

    const promptText = `أنت مساعد تفريغ صوتي. لا تستنتج تشخيصاً طبياً ولا تضف معلومات غير مسموعة.
قم بالاستماع إلى المقطع الصوتي، ثم اكتب:
1. التفريغ النصي الكامل للمحادثة (Transcription) باللغة العربية.
2. ملخصاً موجزاً يقتصر على ما قيل فعلياً.

يجب أن تعيد النتيجة بنظام JSON بهذا الشكل الصارم:
{
  "transcription": "التفريغ النصي...",
  "summary": "الملخص الطبي..."
}`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: promptText },
        ],
      },
      config: { responseMimeType: "application/json" },
    });
    if (!response.text?.trim()) {
      return res.status(502).json({ error: "لم يُرجع Gemini تفريغاً صالحاً." });
    }
    const parsed = JSON.parse(response.text.trim());
    if (
      typeof parsed.transcription !== "string" ||
      !parsed.transcription.trim() ||
      typeof parsed.summary !== "string" ||
      !parsed.summary.trim()
    ) {
      return res
        .status(502)
        .json({ error: "استجابة Gemini الصوتية غير مكتملة." });
    }
    transcription = parsed.transcription.trim();
    summary = parsed.summary.trim();
  } catch (err) {
    console.error("Gemini audio request failed.");
    return res
      .status(503)
      .json({ error: "تعذر الوصول إلى Gemini لمعالجة التسجيل. لم يتم حفظه." });
  }

  const callRecord: VoiceCallRecord = {
    id: newCallId,
    patientId,
    doctorId,
    date: new Date().toISOString(),
    audioUrl: audioData,
    transcription,
    summary,
  };

  if (mongoEnabled) {
    await VoiceCallModel.create(callRecord);
  } else {
    voiceCalls.unshift(callRecord);
    persistJson(callsFile, voiceCalls);
  }
  if (
    !(await auditChangeOrRespond(
      req,
      res,
      authUser,
      "call.create",
      "call",
      newCallId,
    ))
  )
    return;
  res.status(201).json(callRecord);
});

app.get("/api/calls/:patientId", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (!(await hasPatientAccess(authUser, patientId))) {
    return res
      .status(403)
      .json({ error: "لا تملك صلاحية عرض مكالمات هذا المريض." });
  }
  const query: Record<string, unknown> = { patientId };
  if (authUser.role === UserRole.DOCTOR) query.doctorId = authUser.id;
  const patientCalls = mongoEnabled
    ? await VoiceCallModel.find(query).lean()
    : voiceCalls.filter(
        (call) =>
          call.patientId === patientId &&
          (authUser.role !== UserRole.DOCTOR || call.doctorId === authUser.id),
      );
  if (
    !(await auditChangeOrRespond(
      req,
      res,
      authUser,
      "call.list.read",
      "call",
      patientId,
    ))
  )
    return;
  res.json(patientCalls);
});

app.get(
  "/api/calls",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية عرض المحادثات.",
      });
    }
    if (authUser.role === UserRole.ADMIN) {
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "call.list.read",
          "call",
          "all",
        ))
      )
        return;
      return res.json(
        mongoEnabled ? await VoiceCallModel.find().lean() : voiceCalls,
      );
    }
    const assignedPatientIds = (await findAssignedPatients(authUser)).map(
      (patient) => patient.id,
    );
    const query = {
      doctorId: authUser.id,
      patientId: { $in: assignedPatientIds },
    };
    const records = mongoEnabled
      ? await VoiceCallModel.find(query).lean()
      : voiceCalls.filter(
          (call) =>
            call.doctorId === authUser.id &&
            assignedPatientIds.includes(call.patientId),
        );
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "call.list.read",
        "call",
        "assigned",
      ))
    )
      return;
    res.json(records);
  },
);

// NEW: allow the doctor to correct an AI transcription/summary before it's kept in the patient's record
app.put(
  "/api/calls/:id",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  async (req, res) => {
    const { id } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية تعديل المحادثات.",
      });
    }
    const { summary, transcription } = req.body || {};
    const existingCall = mongoEnabled
      ? ((await VoiceCallModel.findOne({ id }).lean()) as any)
      : voiceCalls.find((call) => call.id === id);
    if (!existingCall)
      return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
    const patient = await findPatientById(existingCall.patientId);
    if (!patient || !canAccessCall(authUser, existingCall, patient)) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية تعديل هذا التسجيل الصوتي." });
    }
    if (mongoEnabled) {
      const call = await VoiceCallModel.findOneAndUpdate(
        { id },
        { $set: { summary, transcription } },
        { new: true },
      ).lean();
      if (!call)
        return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "call.update",
          "call",
          id,
        ))
      )
        return;
      return res.json(call);
    }
    const call = voiceCalls.find((c) => c.id === id);
    if (!call) {
      return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
    }

    if (summary !== undefined) call.summary = summary;
    if (transcription !== undefined) call.transcription = transcription;
    persistJson(callsFile, voiceCalls);
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "call.update",
        "call",
        id,
      ))
    )
      return;
    res.json(call);
  },
);

// NEW: allow the doctor to permanently delete a voice call recording
app.delete(
  "/api/calls/:id",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  async (req, res) => {
    const { id } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية حذف المحادثات.",
      });
    }
    const existingCall = mongoEnabled
      ? ((await VoiceCallModel.findOne({ id }).lean()) as any)
      : voiceCalls.find((call) => call.id === id);
    if (!existingCall)
      return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
    const patient = await findPatientById(existingCall.patientId);
    if (!patient || !canAccessCall(authUser, existingCall, patient)) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية حذف هذا التسجيل الصوتي." });
    }
    if (mongoEnabled) {
      const deleted = await VoiceCallModel.findOneAndDelete({ id });
      if (!deleted)
        return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "call.delete",
          "call",
          id,
        ))
      )
        return;
      return res.json({
        success: true,
        message: "تم حذف التسجيل الصوتي بنجاح",
      });
    }
    const index = voiceCalls.findIndex((c) => c.id === id);
    if (index !== -1) {
      voiceCalls.splice(index, 1);
      persistJson(callsFile, voiceCalls);
      if (
        !(await auditChangeOrRespond(
          req,
          res,
          authUser,
          "call.delete",
          "call",
          id,
        ))
      )
        return;
      return res.json({
        success: true,
        message: "تم حذف التسجيل الصوتي بنجاح",
      });
    }
    res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
  },
);

// ==========================================
// Doctor <-> Patient Messaging (used by ChatWidget)
// ==========================================

interface StoredChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  recipientDoctorId?: string;
  text: string;
  sentAt: string;
}

interface ConversationRecord {
  patientId: string;
  messages: StoredChatMessage[];
  readByDoctorAt?: string;
  readByPatientAt?: string;
}

const conversations: Record<string, ConversationRecord> = {};

function getOrCreateConversation(patientId: string): ConversationRecord {
  if (!conversations[patientId]) {
    conversations[patientId] = { patientId, messages: [] };
  }
  return conversations[patientId];
}

function doctorConversationMessages(
  doctorId: string,
  patientId: string,
  messages: StoredChatMessage[],
) {
  return messages.filter(
    (message) =>
      message.senderId === doctorId ||
      message.recipientDoctorId === doctorId ||
      (message.senderRole === "patient" &&
        !message.recipientDoctorId &&
        message.senderId === patientId),
  );
}

app.get(
  "/api/doctors",
  requireAuth as any,
  requireRoles(UserRole.PATIENT) as any,
  async (req, res) => {
  const doctors = mongoEnabled
    ? await UserModel.find({
        role: UserRole.DOCTOR,
        verificationStatus: "approved",
        reviewedBy: { $exists: true, $ne: "" },
        approvedAt: { $exists: true, $ne: "" },
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
      }).lean()
    : users.filter(
        (u) =>
          u.role === UserRole.DOCTOR &&
          isDoctorApproved(u) &&
          !(IS_PRODUCTION && DEMO_USER_IDS.has(u.id)),
      );
  const requestedSpecialty = String(req.query.specialty || "").trim();
  const visibleDoctors = doctors
    .filter(isDoctorApproved)
    .filter((doctor: any) =>
      !requestedSpecialty ||
      matchesSpecialty(requestedSpecialty, doctor.specialty) ||
      matchesSpecialty(requestedSpecialty, doctor.specialtyLabel),
    )
    .map(publicUser);
  res.json(visibleDoctors);
  },
);

app.get(
  "/api/doctors/me",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    res.json(publicUser(authUser));
  },
);

// T3.4: Validate verification document with magic bytes
async function isAllowedVerificationDocument(
  name: string,
  mimeType: string,
  dataUrl: string,
): Promise<boolean> {
  if (!["application/pdf", "image/jpeg", "image/png"].includes(mimeType))
    return false;
  if (!name?.trim() || !dataUrl.startsWith(`data:${mimeType};base64,`))
    return false;

  // T3.4: Use file validation with magic bytes for documents/images
  if (mimeType === "application/pdf") {
    const result = await validateDocumentUpload(dataUrl, 8);
    return result.valid;
  } else {
    const result = await validateImageUpload(dataUrl, 8);
    return result.valid;
  }
}

async function findDoctorVerificationById(id: string): Promise<any | null> {
  if (mongoEnabled) return await DoctorVerificationModel.findOne({ id }).lean();
  return doctorVerifications.find((request) => request.id === id) || null;
}

async function saveDoctorVerification(request: any): Promise<void> {
  if (mongoEnabled) {
    const entries = Object.entries(request).filter(
      ([key]) => key !== "_id" && key !== "__v",
    );
    const setValues = Object.fromEntries(
      entries.filter(([, value]) => value !== undefined),
    );
    const unsetValues = Object.fromEntries(
      entries
        .filter(([, value]) => value === undefined)
        .map(([key]) => [key, 1]),
    );
    const update: Record<string, unknown> = { $set: setValues };
    if (Object.keys(unsetValues).length) update.$unset = unsetValues;
    await DoctorVerificationModel.findOneAndUpdate({ id: request.id }, update, {
      upsert: true,
      new: true,
    });
  } else {
    const index = doctorVerifications.findIndex(
      (item) => item.id === request.id,
    );
    if (index >= 0) doctorVerifications[index] = request;
    else doctorVerifications.unshift(request);
    persistJson(doctorVerificationsFile, doctorVerifications);
  }
}

app.get(
  "/api/doctor-verifications/me",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const request = mongoEnabled
      ? await DoctorVerificationModel.findOne({ doctorId: authUser.id })
          .sort({ submittedAt: -1 })
          .lean()
      : [...doctorVerifications]
          .filter((item) => item.doctorId === authUser.id)
          .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] ||
        null;
    res.json(request);
  },
);

app.post(
  "/api/doctor-verifications",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const {
      specialty,
      specialtyLabel,
      licenseNumber,
      professionalInfo,
      yearsOfExperience,
      documents,
    } = req.body || {};

    if (
      !String(specialty || "").trim() ||
      !String(specialtyLabel || "").trim() ||
      !String(licenseNumber || "").trim() ||
      !String(professionalInfo || "").trim()
    ) {
      return res
        .status(400)
        .json({ error: "يرجى استكمال التخصص ورقم الترخيص والبيانات المهنية." });
    }
    if (!Array.isArray(documents) || documents.length === 0) {
      return res
        .status(400)
        .json({ error: "يجب رفع مستند تحقق واحد على الأقل." });
    }
    const requiredDocumentCategories = ["doctorate", "certification", "syndicate_card"];
    const submittedCategories = new Set(documents.map((document: any) => document?.category));
    if (requiredDocumentCategories.some((category) => !submittedCategories.has(category))) {
      return res.status(400).json({
        error: "يجب إرفاق شهادة الدكتوراه والشهادات المهنية وكارنيه النقابة كلٌ في تصنيفه.",
      });
    }
    if (
      documents.length > 5 ||
      (
        await Promise.all(
          documents.map((document: any) =>
            isAllowedVerificationDocument(
              document.name,
              document.mimeType,
              document.dataUrl,
            ),
          ),
        )
      ).some((valid) => !valid)
    ) {
      return res.status(400).json({
        error:
          "المستندات يجب أن تكون PDF أو JPG أو PNG وبحجم لا يتجاوز 8 ميجابايت.",
      });
    }

    const existing = mongoEnabled
      ? await DoctorVerificationModel.findOne({ doctorId: authUser.id })
          .sort({ submittedAt: -1 })
          .lean()
      : [...doctorVerifications]
          .filter((item) => item.doctorId === authUser.id)
          .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] ||
        null;
    if (existing && ["pending", "under_review"].includes(existing.status)) {
      return res
        .status(409)
        .json({ error: "يوجد طلب تحقق معلق بالفعل ولا يمكن تكراره." });
    }

    const now = new Date().toISOString();
    const reusableId =
      existing?.status === "more_info" ? existing.id : newId("verification");
    const request = {
      id: reusableId,
      doctorId: authUser.id,
      doctorName: authUser.name,
      email: authUser.email,
      specialty: String(specialty).trim(),
      specialtyLabel: String(specialtyLabel).trim(),
      licenseNumber: String(licenseNumber).trim(),
      professionalInfo: String(professionalInfo).trim(),
      yearsOfExperience: Math.max(0, Number(yearsOfExperience) || 0),
      documents: documents.map((document: any) => ({
        name: String(document.name).trim(),
        category: document.category,
        mimeType: document.mimeType,
        dataUrl: document.dataUrl,
        uploadedAt: now,
      })),
      status: "pending",
      reviewerId: undefined,
      reviewerName: undefined,
      reviewerNote: undefined,
      rejectionReason: undefined,
      submittedAt: now,
      updatedAt: now,
      decisions: [
        ...(existing?.status === "more_info" ? existing.decisions || [] : []),
        {
          action: "submitted",
          adminId: undefined,
          adminName: undefined,
          note: "تم إرسال طلب التحقق",
          createdAt: now,
        },
      ],
    };

    await saveDoctorVerification(request);
    await createNotification(authUser.id, {
      type: "verification",
      title: "تم إرسال طلب التحقق",
      message: "تم استلام طلب التحقق وبانتظار مراجعة فريق الإدارة.",
      relatedEntity: "doctor-verification",
      relatedId: request.id,
      eventKey: `${request.id}:submitted`,
    });
    io.to(authUser.id).emit("verification_status", {
      requestId: request.id,
      status: "pending",
    });
    await createAuditLog(
      req,
      authUser,
      "doctor.verification.submit",
      "doctor-verification",
      request.id,
    );
    res.status(201).json(request);
  },
);

// T2.10: Admin stats endpoint - replaces hardcoded presets in AdminPanel
app.get(
  "/api/admin/stats",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    try {
      const doctorsCount = users.filter(
        (u) => u.role === UserRole.DOCTOR,
      ).length;
      const patientsCount = users.filter(
        (u) => u.role === UserRole.PATIENT,
      ).length;
      const scansCount = scans.length;

      res.json({
        usersCount: users.length,
        scansCount,
        doctorsCount,
        patientsCount,
      });
    } catch (err) {
      console.error("Failed to fetch admin stats:", err);
      res.status(500).json({ error: "فشل في تحميل الإحصائيات." });
    }
  },
);

app.get(
  "/api/admin/doctor-verifications",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const status =
      typeof req.query.status === "string" ? req.query.status : "all";
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim().toLowerCase()
        : "";
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = listLimit(req.query.limit ?? req.query.pageSize, 10);
    const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
    const cursor = readListCursor(req.query.cursor);
    const from = typeof req.query.from === "string" ? req.query.from : "";
    const to = typeof req.query.to === "string" ? req.query.to : "";
    let requests: any[];
    let total = 0;
    if (mongoEnabled) {
      const query: Record<string, any> = {};
      if (status !== "all") query.status = status;
      if (search) {
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        query.$or = [
          { doctorName: { $regex: escaped, $options: "i" } },
          { email: { $regex: escaped, $options: "i" } },
          { specialtyLabel: { $regex: escaped, $options: "i" } },
          { licenseNumber: { $regex: escaped, $options: "i" } },
        ];
      }
      if (from || to) query.submittedAt = { ...(from ? { $gte: from } : {}), ...(to ? { $lte: `${to}T23:59:59.999Z` } : {}) };
      total = await DoctorVerificationModel.countDocuments(query);
      if (paged && cursor) query.$and = [{ $or: [
        { submittedAt: { $lt: cursor.sortValue } },
        { submittedAt: cursor.sortValue, id: { $lt: cursor.id } },
      ] }];
      const dbQuery = DoctorVerificationModel.find(query).sort({ submittedAt: -1, id: -1 });
      if (paged) dbQuery.limit(pageSize + 1);
      else dbQuery.skip((page - 1) * pageSize).limit(pageSize);
      requests = await dbQuery.lean();
    } else {
      requests = [...doctorVerifications].filter((request) =>
        (status === "all" || request.status === status) &&
        (!search || `${request.doctorName} ${request.email} ${request.specialtyLabel} ${request.licenseNumber}`.toLowerCase().includes(search)) &&
        (!from || request.submittedAt >= from) && (!to || request.submittedAt <= `${to}T23:59:59.999Z`),
      ).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt) || b.id.localeCompare(a.id));
      total = requests.length;
      if (paged && cursor) requests = requests.filter((request) => request.submittedAt < cursor.sortValue || (request.submittedAt === cursor.sortValue && request.id < cursor.id));
      if (!paged) requests = requests.slice((page - 1) * pageSize, page * pageSize);
      else requests = requests.slice(0, pageSize + 1);
    }
    const hasMore = paged ? requests.length > pageSize : page * pageSize < total;
    const pageItems = paged ? requests.slice(0, pageSize) : requests;
    const last = pageItems[pageItems.length - 1];
    res.json({ requests: pageItems, total, page, pageSize, hasMore, nextCursor: hasMore && last ? makeListCursor(String(last.submittedAt), String(last.id)) : null });
  },
);

app.get(
  "/api/admin/doctor-verifications/:id",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const request = await findDoctorVerificationById(req.params.id);
    if (!request)
      return res.status(404).json({ error: "طلب التحقق غير موجود." });
    if (request.status === "pending") {
      const authUser = (req as express.Request & { authUser?: any }).authUser;
      request.status = "under_review";
      request.updatedAt = new Date().toISOString();
      request.decisions = [
        ...(request.decisions || []),
        {
          action: "under_review",
          adminId: authUser.id,
          adminName: authUser.name,
          note: "تم فتح طلب التحقق للمراجعة",
          createdAt: request.updatedAt,
        },
      ];
      await saveDoctorVerification(request);
    }
    res.json(request);
  },
);

app.post(
  "/api/admin/doctor-verifications/:id/decision",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const request = await findDoctorVerificationById(req.params.id);
    if (!request)
      return res.status(404).json({ error: "طلب التحقق غير موجود." });

    const action = req.body?.action;
    const note = typeof req.body?.note === "string" ? req.body.note.trim() : "";
    const reason =
      typeof req.body?.reason === "string" ? req.body.reason.trim() : "";
    if (!["approved", "rejected", "more_info"].includes(action)) {
      return res.status(400).json({ error: "قرار التحقق غير صالح." });
    }
    if (action === "rejected" && !reason) {
      return res.status(400).json({ error: "سبب رفض الطلب مطلوب." });
    }
    if (action === "more_info" && !note) {
      return res
        .status(400)
        .json({ error: "يرجى كتابة المعلومات المطلوبة من الطبيب." });
    }

    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const now = new Date().toISOString();
    const status = action;
    request.status = status;
    request.updatedAt = now;
    request.reviewerId = authUser.id;
    request.reviewerName = authUser.name;
    request.reviewerNote = note || undefined;
    request.rejectionReason = action === "rejected" ? reason : undefined;
    request.decisions = [
      ...(request.decisions || []),
      {
        action,
        adminId: authUser.id,
        adminName: authUser.name,
        note: note || undefined,
        reason: action === "rejected" ? reason : undefined,
        createdAt: now,
      },
    ];
    await saveDoctorVerification(request);

    const doctorUpdates: Record<string, unknown> = {};
    if (action === "approved") {
      doctorUpdates.verificationStatus = "approved";
      doctorUpdates.specialty = request.specialty;
      doctorUpdates.specialtyLabel = request.specialtyLabel;
      doctorUpdates.approvedAt = now;
      doctorUpdates.rejectedAt = undefined;
      doctorUpdates.rejectionReason = undefined;
    } else if (action === "rejected") {
      doctorUpdates.verificationStatus = "rejected";
      doctorUpdates.rejectedAt = now;
      doctorUpdates.approvedAt = undefined;
      doctorUpdates.rejectionReason = reason;
    } else {
      doctorUpdates.verificationStatus = "pending";
    }
    doctorUpdates.reviewedBy = authUser.id;
    doctorUpdates.reviewedByName = authUser.name;
    doctorUpdates.reviewedAt = now;
    const doctorSet = Object.fromEntries(
      Object.entries(doctorUpdates).filter(([, value]) => value !== undefined),
    );
    const doctorUnset = Object.fromEntries(
      Object.entries(doctorUpdates)
        .filter(([, value]) => value === undefined)
        .map(([key]) => [key, 1]),
    );
    if (mongoEnabled) {
      const update: Record<string, unknown> = { $set: doctorSet };
      if (Object.keys(doctorUnset).length) update.$unset = doctorUnset;
      await UserModel.findOneAndUpdate({ id: request.doctorId }, update);
    } else {
      const doctor = users.find((user) => user.id === request.doctorId);
      if (doctor) Object.assign(doctor, doctorUpdates);
      if (doctor) {
        for (const key of Object.keys(doctorUnset)) delete (doctor as any)[key];
      }
      persistJson(usersFile, users);
    }

    const messages: Record<string, string> = {
      approved: "تم اعتماد حسابك الطبي بنجاح.",
      rejected: `تم رفض طلب التحقق. السبب: ${reason}`,
      more_info: `مطلوب معلومات إضافية: ${note}`,
    };
    await createNotification(request.doctorId, {
      type: "verification",
      title: "تحديث حالة التحقق",
      message: messages[action],
      relatedEntity: "doctor-verification",
      relatedId: request.id,
      eventKey: `${request.id}:${action}:${now}`,
    });
    io.to(request.doctorId).emit("verification_status", {
      requestId: request.id,
      status,
    });
    if (action !== "approved") terminateLiveCallsForUser(request.doctorId);
    await createAuditLog(
      req,
      authUser,
      `doctor.verification.${action}`,
      "doctor-verification",
      request.id,
    );
    res.json(request);
  },
);

app.get(
  "/api/admin/doctors",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const requestedStatus =
      typeof req.query.status === "string" ? req.query.status : "all";
    const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
    const limit = listLimit(req.query.limit, 20);
    const cursor = readListCursor(req.query.cursor);
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const specialty = typeof req.query.specialty === "string" ? req.query.specialty.trim() : "";
    const from = typeof req.query.from === "string" ? req.query.from : "";
    const to = typeof req.query.to === "string" ? req.query.to : "";
    let matchingDoctors: any[];
    let total = 0;
    if (mongoEnabled) {
      const query: Record<string, any> = {
        role: UserRole.DOCTOR,
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
      };
      if (requestedStatus !== "all") query.verificationStatus = requestedStatus;
      if (specialty) query.specialty = specialty;
      if (from || to) query.createdAt = { ...(from ? { $gte: new Date(from) } : {}), ...(to ? { $lte: new Date(`${to}T23:59:59.999Z`) } : {}) };
      if (search) {
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        query.$or = [{ name: { $regex: escaped, $options: "i" } }, { email: { $regex: escaped, $options: "i" } }, { specialty: { $regex: escaped, $options: "i" } }];
      }
      total = await UserModel.countDocuments(query);
      if (paged && cursor) query.id = { ...(query.id || {}), $lt: cursor.id };
      const dbQuery = UserModel.find(query).sort({ id: -1 });
      if (paged) dbQuery.limit(limit + 1);
      matchingDoctors = (await dbQuery.lean()).filter((doctor: any) =>
        requestedStatus === "all" || doctorApprovalStatus(doctor) === requestedStatus,
      );
    } else {
      matchingDoctors = users.filter((user) =>
        user.role === UserRole.DOCTOR && !(IS_PRODUCTION && DEMO_USER_IDS.has(user.id)) &&
        (requestedStatus === "all" || doctorApprovalStatus(user) === requestedStatus) &&
        (!specialty || user.specialty === specialty) &&
        (!from || new Date((user as any).createdAt || 0) >= new Date(from)) &&
        (!to || new Date((user as any).createdAt || 0) <= new Date(`${to}T23:59:59.999Z`)) &&
        (!search || `${user.name} ${user.email} ${user.specialty || ""}`.toLowerCase().includes(search.toLowerCase())),
      ).sort((a, b) => String(b.id).localeCompare(String(a.id)));
      total = matchingDoctors.length;
      if (paged && cursor) matchingDoctors = matchingDoctors.filter((doctor) => String(doctor.id) < cursor.id);
      if (paged) matchingDoctors = matchingDoctors.slice(0, limit + 1);
    }
    const hasMore = paged && matchingDoctors.length > limit;
    const pageDoctors = paged ? matchingDoctors.slice(0, limit) : matchingDoctors;
    const response = await Promise.all(
      pageDoctors.map(async (doctor) => {
        const verification = mongoEnabled
          ? await DoctorVerificationModel.findOne({ doctorId: doctor.id })
              .sort({ submittedAt: -1 })
              .lean()
          : [...doctorVerifications]
              .filter((request) => request.doctorId === doctor.id)
              .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] ||
            null;
        return {
          ...publicUser(doctor),
          verificationStatus: doctorApprovalStatus(doctor),
          latestVerification: verification,
        };
      }),
    );
    if (!paged) return res.json(response);
    const last = pageDoctors[pageDoctors.length - 1];
    res.json({ items: response, total, hasMore, nextCursor: hasMore && last ? makeListCursor(String(last.id), String(last.id)) : null });
  },
);

app.post(
  "/api/admin/doctors/:id/status",
  requireAuth as any,
  requireRoles(UserRole.ADMIN) as any,
  async (req, res) => {
    const { status, reason } = req.body || {};
    const rejectionReason = typeof reason === "string" ? reason.trim() : "";
    if (!["approved", "rejected", "suspended"].includes(status)) {
      return res.status(400).json({ error: "حالة اعتماد الطبيب غير صالحة." });
    }
    if (status === "rejected" && !rejectionReason) {
      return res.status(400).json({ error: "سبب رفض الطبيب مطلوب." });
    }

    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const doctor = mongoEnabled
      ? await UserModel.findOne({
          id: req.params.id,
          role: UserRole.DOCTOR,
        }).lean()
      : users.find(
          (user) => user.id === req.params.id && user.role === UserRole.DOCTOR,
        );
    if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });

    const now = new Date().toISOString();
    const updates: Record<string, unknown> = {
      verificationStatus: status,
      reviewedBy: authUser.id,
      reviewedByName: authUser.name,
      reviewedAt: now,
    };
    const unset: Record<string, 1> = {};
    if (status === "approved") {
      updates.approvedAt = now;
      unset.rejectionReason = 1;
      unset.rejectedAt = 1;
    } else if (status === "rejected") {
      updates.rejectedAt = now;
      updates.rejectionReason = rejectionReason;
      unset.approvedAt = 1;
    }

    let updatedDoctor: any;
    if (mongoEnabled) {
      const update: Record<string, unknown> = { $set: updates };
      if (Object.keys(unset).length) update.$unset = unset;
      updatedDoctor = await UserModel.findOneAndUpdate(
        { id: req.params.id, role: UserRole.DOCTOR },
        update,
        { new: true },
      ).lean();
    } else {
      updatedDoctor = Object.assign(doctor, updates);
      if (status !== "rejected") delete updatedDoctor.rejectionReason;
      if (status !== "approved") delete updatedDoctor.approvedAt;
      if (status !== "rejected") delete updatedDoctor.rejectedAt;
      persistJson(usersFile, users);
    }

    if (status === "approved" || status === "rejected") {
      const latestVerification = mongoEnabled
        ? await DoctorVerificationModel.findOne({ doctorId: req.params.id })
            .sort({ submittedAt: -1 })
            .lean()
        : [...doctorVerifications]
            .filter((request) => request.doctorId === req.params.id)
            .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] ||
          null;
      if (latestVerification) {
        latestVerification.status = status;
        latestVerification.updatedAt = now;
        latestVerification.reviewerId = authUser.id;
        latestVerification.reviewerName = authUser.name;
        latestVerification.rejectionReason =
          status === "rejected" ? rejectionReason : undefined;
        latestVerification.decisions = [
          ...(latestVerification.decisions || []),
          {
            action: status,
            adminId: authUser.id,
            adminName: authUser.name,
            reason: status === "rejected" ? rejectionReason : undefined,
            createdAt: now,
          },
        ];
        await saveDoctorVerification(latestVerification);
      }
    }

    const statusMessages: Record<string, string> = {
      approved:
        "تم اعتماد حسابك الطبي ويمكنك الآن الوصول إلى المرضى المعينين لك.",
      rejected: `تم رفض حسابك الطبي. السبب: ${rejectionReason}`,
      suspended:
        "تم تعليق حسابك الطبي مؤقتاً، ولا يمكنك الوصول إلى بيانات المرضى.",
    };
    await createNotification(req.params.id, {
      type: "verification",
      title: "تحديث حالة الحساب الطبي",
      message: statusMessages[status],
      relatedEntity: "doctor",
      relatedId: req.params.id,
      eventKey: `doctor-status:${req.params.id}:${status}:${now}`,
    });
    io.to(req.params.id).emit("verification_status", { status });
    if (status !== "approved") terminateLiveCallsForUser(req.params.id);
    await createAuditLog(
      req,
      authUser,
      `doctor.status.${status}`,
      "doctor",
      req.params.id,
    );
    res.json({
      ...publicUser(updatedDoctor),
      verificationStatus: doctorApprovalStatus(updatedDoctor),
    });
  },
);

app.patch("/api/doctors/:id", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role !== UserRole.ADMIN && authUser.id !== req.params.id) {
    return res.status(403).json({ error: "لا يمكنك تعديل ملف طبيب آخر." });
  }
  const allowed = [
    "name",
    "avatarUrl",
    "specialty",
    "specialties",
    "phone",
    "qualifications",
    "university",
    "yearsOfExperience",
    "certifications",
    "professionalAchievements",
    "description",
    "areasOfExpertise",
    "languages",
    "availability",
  ];
  const updates: Record<string, unknown> = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  if (mongoEnabled) {
    const doctor = await UserModel.findOneAndUpdate(
      { id: req.params.id, role: UserRole.DOCTOR },
      { $set: updates },
      { new: true },
    ).lean();
    if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });

    // Step 1.9: Audit log for doctor profile update
    await createAuditLog(
      req,
      authUser,
      "doctor.update",
      "doctor",
      req.params.id,
    );

    return res.json(publicUser(doctor));
  }
  const doctor = users.find(
    (u) => u.id === req.params.id && u.role === UserRole.DOCTOR,
  ) as any;
  if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });
  Object.assign(doctor, updates);

  // Step 1.9: Audit log for doctor profile update
  await createAuditLog(req, authUser, "doctor.update", "doctor", req.params.id);

  res.json(publicUser(doctor));
});

app.get(
  "/api/conversations",
  requireAuth as any,
  requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any,
  async (req, res) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية عرض المحادثات.",
      });
    }
    const paged = req.query.limit !== undefined || typeof req.query.cursor === "string";
    const limit = listLimit(req.query.limit, 20);
    const cursor = readListCursor(req.query.cursor);
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const unreadOnly = req.query.unread === "true";
    const from = typeof req.query.from === "string" ? req.query.from : "";
    const to = typeof req.query.to === "string" ? req.query.to : "";
    let patientUsers: any[];
    let total = 0;
    if (mongoEnabled) {
      const patientQuery: Record<string, any> = {
        role: UserRole.PATIENT,
        ...(authUser.role === UserRole.DOCTOR ? { assignedDoctorIds: authUser.id } : {}),
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {}),
      };
      if (search) {
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        patientQuery.$or = [{ name: { $regex: escaped, $options: "i" } }, { id: { $regex: escaped, $options: "i" } }];
      }
      total = await UserModel.countDocuments(patientQuery);
      if (paged && cursor) patientQuery.id = { ...(patientQuery.id || {}), $lt: cursor.id };
      const patientsQuery = UserModel.find(patientQuery).sort({ id: -1 });
      if (paged) patientsQuery.limit(limit + 1);
      patientUsers = await patientsQuery.lean();
    } else {
      patientUsers = (await findAssignedPatients(authUser)).filter((patient) =>
        !search || `${patient.name || ""} ${patient.id || ""}`.toLowerCase().includes(search.toLowerCase()),
      ).sort((a, b) => String(b.id).localeCompare(String(a.id)));
      total = patientUsers.length;
      if (paged && cursor) patientUsers = patientUsers.filter((patient) => String(patient.id) < cursor.id);
    }
    if (paged) patientUsers = patientUsers.slice(0, limit + 1);

    const list = await Promise.all(
      patientUsers.map(async (p) => {
        const conv = mongoEnabled
          ? ((await ConversationModel.findOne({
              patientId: p.id,
            }).lean()) as ConversationRecord | null) ||
            getOrCreateConversation(p.id)
          : conversations[p.id];
        const messages =
          authUser.role === UserRole.DOCTOR
            ? doctorConversationMessages(
                authUser.id,
                p.id,
                conv?.messages || [],
              )
            : conv?.messages || [];
        const lastMsg = messages[messages.length - 1];
        const unreadCount = messages.filter(
          (m) =>
            m.senderRole === "patient" &&
            (!conv?.readByDoctorAt || m.sentAt > conv.readByDoctorAt),
        ).length;

        return {
          id: p.id,
          patientId: p.id,
          patientName: p.name,
          lastMessage: lastMsg?.text,
          lastMessageAt: lastMsg?.sentAt,
          unreadCount,
        };
      }),
    );

    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "conversation.list.read",
        "patient",
        "assigned",
      ))
    )
      return;
    const filteredList = list.filter((conversation) =>
      (!unreadOnly || conversation.unreadCount > 0) &&
      (!from || String(conversation.lastMessageAt || "") >= from) &&
      (!to || String(conversation.lastMessageAt || "") <= `${to}T23:59:59.999Z`),
    );
    if (!paged) return res.json(filteredList);
    const page = paginateDescending(filteredList, limit, cursor, (conversation) => String(conversation.patientId));
    res.json({ ...page, total, items: page.items.map(({ id: _id, ...conversation }) => conversation) });
  },
);

// Patient-facing view of their own conversation, including their own unread count
// (messages sent by the doctor that the patient hasn't opened yet).
app.get(
  "/api/conversations/:patientId/patient-summary",
  requireAuth as any,
  async (req, res) => {
    const { patientId } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const requestedDoctorId =
      typeof req.query.doctorId === "string" ? req.query.doctorId : undefined;
    if (
      authUser.role === UserRole.DOCTOR &&
      requestedDoctorId &&
      requestedDoctorId !== authUser.id
    ) {
      return res.status(403).json({ error: "لا يمكنك عرض محادثة طبيب آخر." });
    }
    const doctorId =
      authUser.role === UserRole.DOCTOR ? authUser.id : requestedDoctorId;
    if (!(await hasPatientAccess(authUser, patientId))) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية عرض محادثة هذا المريض." });
    }
    const conv = mongoEnabled
      ? ((await ConversationModel.findOne({
          patientId,
        }).lean()) as ConversationRecord | null) ||
        getOrCreateConversation(patientId)
      : getOrCreateConversation(patientId);
    const scopedMessages = doctorId
      ? (conv?.messages || []).filter(
          (message) =>
            message.senderId === doctorId ||
            message.recipientDoctorId === doctorId ||
            (!message.recipientDoctorId && message.senderId === patientId),
        )
      : conv?.messages || [];
    const unreadCount = scopedMessages.filter(
      (m) =>
        m.senderRole === "doctor" &&
        (!conv.readByPatientAt || m.sentAt > conv.readByPatientAt),
    ).length;
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "conversation.read",
        "patient",
        patientId,
      ))
    )
      return;
    res.json({ messages: scopedMessages, unreadCount });
  },
);

app.get(
  "/api/conversations/:patientId/messages",
  requireAuth as any,
  async (req, res) => {
    const { patientId } = req.params;
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (!(await hasPatientAccess(authUser, patientId))) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية عرض محادثة هذا المريض." });
    }
    const conv = mongoEnabled
      ? ((await ConversationModel.findOne({
          patientId,
        }).lean()) as ConversationRecord | null) ||
        getOrCreateConversation(patientId)
      : getOrCreateConversation(patientId);
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "conversation.messages.read",
        "patient",
        patientId,
      ))
    )
      return;
    res.json(
      authUser.role === UserRole.DOCTOR
        ? doctorConversationMessages(
            authUser.id,
            patientId,
            conv?.messages || [],
          )
        : conv?.messages || [],
    );
  },
);

app.post(
  "/api/conversations/:patientId/messages",
  requireAuth as any,
  async (req, res) => {
    const { patientId } = req.params;
    // Step 1.1: Server derives sender identity from token only - ignore client-sent senderId/senderRole
    const { text, recipientDoctorId } = req.body || {};
    const authUser = (req as express.Request & { authUser?: any }).authUser;

    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
      return res.status(403).json({
        error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إرسال الرسائل.",
      });
    }

    // Step 1.1: Validate with updated schema
    const validation = sendMessageSchema.safeParse({ text, recipientDoctorId });
    if (!validation.success) {
      return res.status(400).json({
        error: "بيانات الرسالة غير صالحة.",
        details: validation.error.issues,
      });
    }

    // Step 1.1: Use authUser for sender identity (no longer trust client input)
    if (
      (authUser.role !== UserRole.PATIENT &&
        authUser.role !== UserRole.DOCTOR) ||
      !(await hasPatientAccess(authUser, patientId))
    ) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية إرسال رسالة في محادثة هذا المريض." });
    }
    if (
      authUser.role === UserRole.DOCTOR &&
      recipientDoctorId &&
      recipientDoctorId !== authUser.id
    ) {
      return res
        .status(403)
        .json({ error: "لا يمكنك إرسال رسالة بهوية طبيب آخر." });
    }
    if (authUser.role === UserRole.PATIENT) {
      if (!recipientDoctorId || typeof recipientDoctorId !== "string") {
        return res
          .status(400)
          .json({ error: "يرجى اختيار طبيب قبل إرسال الرسالة." });
      }
      const selectedDoctor = await findUserById(recipientDoctorId);
      if (!selectedDoctor || !isDoctorApproved(selectedDoctor)) {
        return res
          .status(403)
          .json({ error: "الطبيب المختار غير متاح للمحادثة." });
      }

      // T2.6: Ensure doctor is assigned to patient
      const patient = await findUserById(patientId);
      if (
        !patient ||
        !(patient.assignedDoctorIds || []).includes(recipientDoctorId)
      ) {
        return res
          .status(403)
          .json({
            error:
              "هذا الطبيب غير معيّن على حسابك. يرجى طلب تعيين طبيب من الإدارة أولاً.",
          });
      }
    }
    const message: StoredChatMessage = {
      id: newId("msg"),
      senderId: authUser.id, // Step 1.1: Derived from token, not client
      senderRole: authUser.role, // Step 1.1: Derived from token, not client
      recipientDoctorId:
        typeof recipientDoctorId === "string" ? recipientDoctorId : undefined,
      text,
      sentAt: new Date().toISOString(),
    };
    if (mongoEnabled) {
      await ConversationModel.findOneAndUpdate(
        { patientId },
        { $setOnInsert: { patientId }, $push: { messages: message } },
        { upsert: true, new: true },
      );
    } else {
      const conv = getOrCreateConversation(patientId);
      conv.messages.push(message);
    }

    const recipientId = authUser.role === UserRole.PATIENT
      ? recipientDoctorId
      : patientId;
    const recipientRole = authUser.role === UserRole.PATIENT ? "doctor" : "patient";
    const senderLabel = authUser.role === UserRole.DOCTOR ? `د. ${authUser.name}` : authUser.name;
    if (recipientId) {
      io.to(patientId).emit("message:new", { patientId, message });
      if (recipientId !== patientId) io.to(recipientId).emit("message:new", { patientId, message });
      try {
        await createNotification(recipientId, {
          type: "message",
          title: authUser.role === UserRole.DOCTOR ? "رسالة جديدة من الطبيب" : "رسالة جديدة من مريض",
          message: `لديك رسالة جديدة من ${senderLabel}.`,
          patientId,
          relatedEntity: "conversation",
          relatedId: patientId,
          eventKey: message.id,
          details: { senderId: authUser.id, senderRole: authUser.role, recipientRole },
        });
      } catch (error) {
        console.error("Failed to create message notification:", error);
      }
    }

    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "conversation.message.create",
        "patient",
        patientId,
      ))
    )
      return;
    res.status(201).json(message);
  },
);

app.post(
  "/api/conversations/:patientId/read",
  requireAuth as any,
  async (req, res) => {
    const { patientId } = req.params;
    const { role } = req.body || {}; // "doctor" (default, for backward compatibility) | "patient"
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    const effectiveRole = role === "patient" ? "patient" : "doctor";
    if (authUser.role !== effectiveRole) {
      return res
        .status(403)
        .json({ error: "نوع دور القراءة غير متطابق مع الجلسة." });
    }
    if (!(await hasPatientAccess(authUser, patientId))) {
      return res
        .status(403)
        .json({ error: "لا تملك صلاحية تحديث قراءة محادثة هذا المريض." });
    }
    const readAt = new Date().toISOString();
    if (mongoEnabled) {
      await ConversationModel.findOneAndUpdate(
        { patientId },
        effectiveRole === "patient"
          ? { $set: { readByPatientAt: readAt } }
          : { $set: { readByDoctorAt: readAt } },
        { upsert: true },
      );
    } else {
      const conv = getOrCreateConversation(patientId);
      if (effectiveRole === "patient") conv.readByPatientAt = readAt;
      else conv.readByDoctorAt = readAt;
    }
    if (
      !(await auditChangeOrRespond(
        req,
        res,
        authUser,
        "conversation.read",
        "patient",
        patientId,
      ))
    )
      return;
    res.json({ success: true });
  },
);

// ==========================================
// Real-time signaling for voice/video calls (WebRTC via Socket.io)
// ==========================================

type LiveCall = {
  callerId: string;
  calleeId: string;
  status: "ringing" | "accepted";
  timeout?: ReturnType<typeof setTimeout>;
};
const liveCalls = new Map<string, LiveCall>();
const CALL_INVITATION_TIMEOUT_MS = 60_000;

function liveCallKey(firstId: string, secondId: string): string {
  return JSON.stringify([firstId, secondId].sort());
}

function removeLiveCall(key: string, call: LiveCall): void {
  if (call.timeout) clearTimeout(call.timeout);
  if (liveCalls.get(key) === call) liveCalls.delete(key);
}

function terminateLiveCallsForUser(userId: string): void {
  for (const [key, call] of liveCalls) {
    if (call.callerId !== userId && call.calleeId !== userId) continue;
    removeLiveCall(key, call);
    const otherUserId =
      call.callerId === userId ? call.calleeId : call.callerId;
    io.to(userId).emit("call:end", { fromUserId: otherUserId });
    io.to(otherUserId).emit("call:end", { fromUserId: userId });
  }
}

async function canCallUser(
  callerId: string,
  recipientId: string,
): Promise<boolean> {
  const caller = await findUserById(callerId);
  const recipient = await findUserById(recipientId);
  if (!caller || !recipient) return false;

  const patient = caller.role === UserRole.PATIENT ? caller : recipient;
  const doctor = caller.role === UserRole.DOCTOR ? caller : recipient;
  if (patient.role !== UserRole.PATIENT || doctor.role !== UserRole.DOCTOR)
    return false;
  if (!isDoctorApproved(doctor)) return false;

  const patientRecord = await findPatientById(patient.id);
  return !!patientRecord && canAccessPatient(doctor, patientRecord);
}

io.on("connection", (socket) => {
  const callerId = socket.data.userId as string;
  const authTimer = setTimeout(
    () => socket.disconnect(true),
    Math.max(0, socket.data.authExpiresAt * 1000 - Date.now()),
  );
  authTimer.unref();
  const rejectCall = () =>
    socket.emit("call:error", {
      message: "المكالمة غير مصرح بها أو لم تعد متاحة.",
    });

  socket.on("call:invite", async (payload: unknown) => {
    try {
      // Step 1.6: Validate schema and check rate limit
      const validated = validateCallEvent(
        socket,
        payload,
        callInviteSchema,
        "call:invite",
      );
      if (!validated) return;

      const { toUserId: recipientId, callType } = validated;
      if (
        typeof recipientId !== "string" ||
        !recipientId ||
        recipientId === callerId ||
        (callType !== "audio" && callType !== "video") ||
        !(await canCallUser(callerId, recipientId))
      ) {
        rejectCall();
        return;
      }

      const key = liveCallKey(callerId, recipientId);
      if (liveCalls.has(key)) {
        rejectCall();
        return;
      }

      const caller = await findUserById(callerId);
      if (!caller) {
        rejectCall();
        return;
      }
      if (liveCalls.has(key)) {
        rejectCall();
        return;
      }
      const call: LiveCall = {
        callerId,
        calleeId: recipientId,
        status: "ringing",
      };
      call.timeout = setTimeout(() => {
        if (liveCalls.get(key) !== call) return;
        removeLiveCall(key, call);
        io.to(callerId).emit("call:end", { fromUserId: recipientId });
        io.to(recipientId).emit("call:end", { fromUserId: callerId });
      }, CALL_INVITATION_TIMEOUT_MS);
      call.timeout.unref();
      liveCalls.set(key, call);
      io.to(recipientId).emit("call:incoming", {
        fromUserId: callerId,
        fromName: caller.name,
        callType,
      });
    } catch (error) {
      console.error("Socket call invitation failed.", error);
      rejectCall();
    }
  });

  socket.on("call:accept", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent<{ toUserId: string }>(
      socket,
      payload,
      callAcceptSchema,
      "call:accept",
    );
    if (!validated) return;

    const { toUserId: recipientId } = validated;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    if (
      !call ||
      call.status !== "ringing" ||
      call.callerId !== recipientId ||
      call.calleeId !== callerId
    ) {
      rejectCall();
      return;
    }
    call.status = "accepted";
    if (call.timeout) clearTimeout(call.timeout);
    call.timeout = undefined;
    io.to(recipientId).emit("call:accepted", { fromUserId: callerId });
  });

  socket.on("call:reject", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent<{ toUserId: string }>(
      socket,
      payload,
      callRejectSchema,
      "call:reject",
    );
    if (!validated) return;

    const { toUserId: recipientId } = validated;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    if (
      !call ||
      call.status !== "ringing" ||
      call.callerId !== recipientId ||
      call.calleeId !== callerId
    ) {
      rejectCall();
      return;
    }
    removeLiveCall(key, call);
    io.to(recipientId).emit("call:rejected", { fromUserId: callerId });
  });

  socket.on("call:offer", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent<{
      toUserId: string;
      sdp: { type: "offer" | "answer" | "pranswer" | "rollback"; sdp: string };
    }>(
      socket,
      payload,
      callSdpSchema,
      "call:offer",
    );
    if (!validated) return;

    const { toUserId: recipientId, sdp } = validated;
    const call =
      typeof recipientId === "string"
        ? liveCalls.get(liveCallKey(callerId, recipientId))
        : undefined;

    // T3.9: Validate SDP size (max 50KB)
    const sdpString = JSON.stringify(sdp);
    if (sdpString.length > 50 * 1024) {
      socket.emit("call:error", { message: "SDP size exceeds limit" });
      return;
    }

    if (
      !call ||
      call.status !== "accepted" ||
      call.callerId !== callerId ||
      call.calleeId !== recipientId ||
      !sdp
    ) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:offer", {
      fromUserId: callerId,
      sdp,
    });
  });

  socket.on("call:answer", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent<{
      toUserId: string;
      sdp: { type: "offer" | "answer" | "pranswer" | "rollback"; sdp: string };
    }>(
      socket,
      payload,
      callSdpSchema,
      "call:answer",
    );
    if (!validated) return;

    const { toUserId: recipientId, sdp } = validated;
    const call =
      typeof recipientId === "string"
        ? liveCalls.get(liveCallKey(callerId, recipientId))
        : undefined;

    // T3.9: Validate SDP size (max 50KB)
    const sdpString = JSON.stringify(sdp);
    if (sdpString.length > 50 * 1024) {
      socket.emit("call:error", { message: "SDP size exceeds limit" });
      return;
    }

    if (
      !call ||
      call.status !== "accepted" ||
      call.calleeId !== callerId ||
      call.callerId !== recipientId ||
      !sdp
    ) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:answer", {
      fromUserId: callerId,
      sdp,
    });
  });

  socket.on("call:ice-candidate", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent<{
      toUserId: string;
      candidate: { candidate: string; sdpMid?: string | null; sdpMLineIndex?: number | null; usernameFragment?: string | null };
    }>(
      socket,
      payload,
      callCandidateSchema,
      "call:ice-candidate",
    );
    if (!validated) return;

    const { toUserId: recipientId, candidate } = validated;
    const call =
      typeof recipientId === "string"
        ? liveCalls.get(liveCallKey(callerId, recipientId))
        : undefined;

    // T3.9: Validate candidate size (max 10KB)
    const candidateString = candidate.candidate;
    if (candidateString.length > 10 * 1024) {
      socket.emit("call:error", {
        message: "ICE candidate size exceeds limit",
      });
      return;
    }

    if (
      !call ||
      call.status !== "accepted" ||
      !candidate ||
      !(
        (call.callerId === callerId && call.calleeId === recipientId) ||
        (call.calleeId === callerId && call.callerId === recipientId)
      )
    ) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:ice-candidate", {
      fromUserId: callerId,
      candidate,
    });
  });

  socket.on("call:end", (payload: unknown) => {
    // Step 1.6: Validate schema and check rate limit
    const validated = validateCallEvent(
      socket,
      payload,
      callEndSchema,
      "call:end",
    );
    if (!validated) return;

    const { toUserId: recipientId } = validated;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    const expectedRecipient =
      call?.callerId === callerId ? call.calleeId : call?.callerId;
    if (!call || expectedRecipient !== recipientId) {
      rejectCall();
      return;
    }
    removeLiveCall(key, call);
    io.to(recipientId).emit("call:end", { fromUserId: callerId });
  });

  socket.on("disconnect", () => {
    // Step 1.6: Cleanup rate limiters
    cleanupSocket(socket);

    clearTimeout(authTimer);
    if (io.sockets.adapter.rooms.get(callerId)?.size) return;
    for (const [key, call] of liveCalls) {
      if (call.callerId !== callerId && call.calleeId !== callerId) continue;
      removeLiveCall(key, call);
      const recipientId =
        call.callerId === callerId ? call.calleeId : call.callerId;
      io.to(recipientId).emit("call:end", { fromUserId: callerId });
    }
  });

  // Handle real-time notification requests
  socket.on("notification:get", async () => {
    // Step 1.6: Rate limit notification requests
    if (!checkRateLimit(socket, notificationEventLimiter, "notification:get"))
      return;

    try {
      const userNotifications: any[] = [];
      if (mongoEnabled) {
        const dbNotifications = await NotificationModel.find({
          recipientId: callerId,
        })
          .sort({ createdAt: -1 })
          .limit(50)
          .lean();
        userNotifications.push(...dbNotifications);
      } else {
        userNotifications.push(
          ...notifications
            .filter((n) => n.recipientId === callerId)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
            .slice(0, 50),
        );
      }
      socket.emit("notification:list", userNotifications);
    } catch (error) {
      console.error("Failed to fetch notifications via Socket.IO:", error);
    }
  });

  // Handle marking notification as read via Socket.IO
  socket.on("notification:read", async (notificationId: string) => {
    // Step 1.6: Rate limit notification requests
    if (!checkRateLimit(socket, notificationEventLimiter, "notification:read"))
      return;

    try {
      if (mongoEnabled) {
        const updated = await NotificationModel.findOneAndUpdate(
          { id: notificationId, recipientId: callerId },
          { $set: { read: true } },
          { new: true },
        ).lean();
        if (updated) {
          socket.emit("notification:read:confirm", {
            id: notificationId,
            read: true,
          });
        }
      } else {
        const notification = notifications.find(
          (n) => n.id === notificationId && n.recipientId === callerId,
        );
        if (notification) {
          notification.read = true;
          try {
            persistJson(notificationsFile, notifications);
          } catch (error) {
            // ignore
          }
          socket.emit("notification:read:confirm", {
            id: notificationId,
            read: true,
          });
        }
      }
    } catch (error) {
      console.error(
        "Failed to mark notification as read via Socket.IO:",
        error,
      );
    }
  });
});

// ==========================================
// Serve Application Assets (Express + Vite)
// ==========================================

// T2.8: 404 handler for API routes (before SPA fallback)
app.use("/api", (req, res, next) => {
  res.status(404).json({ error: "API endpoint not found" });
});

// T2.8: Global error handler (must be last middleware)
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error("Unhandled error:", err);

    // If headers already sent, delegate to Express default error handler
    if (res.headersSent) {
      return next(err);
    }

    const status = err.status || err.statusCode || 500;
    const message = err.message || "حدث خطأ داخلي في الخادم";

    res.status(status).json({
      error: message,
      ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
    });
  },
);

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.error(
      "⚠️  MongoDB connection failed:",
      error instanceof Error ? error.message : error,
    );
    if (IS_PRODUCTION) {
      process.exitCode = 1;
      return;
    }
    console.log("   Continuing in demo mode with in-memory storage.");
    console.log("   To enable MongoDB: Set valid MONGODB_URI in .env file");
    mongoEnabled = false;
  }
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      ...(process.env.DISABLE_HMR === "true" ? { server: { middlewareMode: true, hmr: false } } : {}),
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware dynamically for development.");
  } else {
    const distPath = path
      .join(__dirname, "dist")
      .replace(/dist[\\\/]dist$/, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static production assets from ${distPath}`);
  }

  if (!process.env.VERCEL) {
    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(
        `Intelligent Medical Diagnostic App running on http://localhost:${PORT}`,
      );
    });
  }
}

startServer();

// T2.8: Handle unhandled promise rejections
process.on("unhandledRejection", (reason: any, promise: Promise<any>) => {
  console.error("Unhandled Promise Rejection:", reason);
  console.error("Promise:", promise);
  // In production, you might want to log to external service
  // For now, we log and continue (don't crash the server)
});

// T2.8: Handle uncaught exceptions
process.on("uncaughtException", (error: Error) => {
  console.error("Uncaught Exception:", error);
  console.error("Stack:", error.stack);
  // Log to external service if available
  // Exit gracefully after logging
  process.exit(1);
});

export default app;
