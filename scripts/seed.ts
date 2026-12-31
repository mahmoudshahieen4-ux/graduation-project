import { fakerAR } from "@faker-js/faker";
import bcrypt from "bcryptjs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import {
  createStorageAdapterFromEnv,
  initializeStorage,
} from "../src/storage/index.ts";
import {
  connectDatabase,
  ConversationModel,
  DiagnosisReviewModel,
  MedicalScanModel,
  NotificationModel,
  UserModel,
} from "../src/models/index.ts";
import { getSpecialtyLabel, SPECIALTY_KEYS } from "../src/shared/specialties.ts";
import { getStorage } from "../src/storage/index.ts";

const SEED = 20261213;
const SEED_PREFIX = "seed-";
const SEED_EMAIL_DOMAIN = "@seed.test";
const ANCHOR_DATE = new Date("2026-12-01T00:00:00.000Z");
export const DOCTORS_PER_SPECIALTY = 8;
const PATIENT_COUNT = 2_000;
const SCAN_COUNT = 10_000;
const SEED_PLACEHOLDER_KEY = "seed/placeholder.svg";

fakerAR.seed(SEED);
dotenv.config({ quiet: true, override: false });

class SeedScriptError extends Error {}

const scanTypes = [
  { scanType: "X-Ray", kind: "xray" as const },
  { scanType: "CT Scan", kind: "other" as const },
  { scanType: "MRI", kind: "other" as const },
  { scanType: "Lab Test", kind: "lab" as const },
];
const severities = ["Normal", "Mild", "Moderate", "Critical"] as const;
const reviewStatuses = [
  "approved",
  "rejected",
  "additional_information_required",
] as const;
const verificationStatuses = [
  "approved",
  "approved",
  "approved",
  "approved",
  "approved",
  "pending",
  "rejected",
  "suspended",
] as const;

function stableId(category: string, index: number): string {
  return `${SEED_PREFIX}${category}-${String(index).padStart(6, "0")}`;
}

function dateBeforeAnchor(daysAgo: number): string {
  return new Date(ANCHOR_DATE.getTime() - daysAgo * 86_400_000).toISOString();
}

function pick<T>(items: readonly T[]): T {
  return fakerAR.helpers.arrayElement([...items]);
}

function hashIndex(value: string, max: number): number {
  return createHash("sha256").update(value).digest().readUInt32BE(0) % max;
}

function sampleResult(index: number, specialty: string) {
  const severity = severities[index % severities.length];
  return {
    diagnosis: `نتيجة تجريبية ${index + 1}`,
    confidence: 55 + (index % 45),
    normalConfidence: 45 - (index % 45),
    reportArabic: "بيانات اصطناعية للاختبار فقط وليست قراءة طبية أو تشخيصاً.",
    findings: ["معلومة تجريبية غير سريرية"],
    recommendedSpecialty: getSpecialtyLabel(specialty),
    severity,
    recommendations: ["هذه بيانات اختبار؛ لا تستخدم لاتخاذ قرار طبي."],
  };
}

function makePlaceholderSvg(): Buffer {
  return Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><rect width="640" height="420" fill="#172033"/><path d="M320 65v290M200 135h240M210 300h220" stroke="#64748b" stroke-width="12" opacity=".55"/><text x="320" y="390" fill="#cbd5e1" font-family="sans-serif" font-size="22" text-anchor="middle">Synthetic test placeholder</text></svg>',
    "utf8",
  );
}

async function insertInBatches<T>(
  model: mongoose.Model<T>,
  records: Array<Record<string, unknown>>,
  batchSize = 500,
): Promise<void> {
  for (let offset = 0; offset < records.length; offset += batchSize) {
    await model.insertMany(records.slice(offset, offset + batchSize), {
      ordered: true,
    });
  }
}

async function deleteSeedData(): Promise<void> {
  const seedUsers = await UserModel.find()
    .where("email")
    .regex(/@seed\.test$/i)
    .select("id")
    .lean();
  const seedUserIds = seedUsers.map((user) => user.id);
  await Promise.all([
    NotificationModel.deleteMany({
      $or: [{ id: /^seed-/ }, { recipientId: { $in: seedUserIds } }],
    }),
    ConversationModel.deleteMany({ patientId: /^seed-/ }),
    DiagnosisReviewModel.deleteMany({ id: /^seed-/ }),
    MedicalScanModel.deleteMany({ id: /^seed-/ }),
  ]);
  await UserModel.deleteMany().where("email").regex(/@seed\.test$/i);
  await getStorage().delete(SEED_PLACEHOLDER_KEY);
}

async function seedData(password: string): Promise<void> {
  const doctors: Array<Record<string, unknown>> = [];
  const doctorsBySpecialty = new Map<string, Array<Record<string, unknown>>>();
  const passwordHash = await bcrypt.hash(password, 12);
  let doctorIndex = 0;

  for (const specialty of SPECIALTY_KEYS) {
    const specialtyDoctors: Array<Record<string, unknown>> = [];
    for (let withinSpecialty = 0; withinSpecialty < DOCTORS_PER_SPECIALTY; withinSpecialty++) {
      doctorIndex++;
      const id = stableId("doctor", doctorIndex);
      const status = verificationStatuses[withinSpecialty];
      const doctor = {
        id,
        email: `doctor-${String(doctorIndex).padStart(4, "0")}${SEED_EMAIL_DOMAIN}`,
        passwordHash,
        name: fakerAR.person.fullName(),
        role: "doctor",
        specialty,
        specialtyLabel: getSpecialtyLabel(specialty),
        verificationStatus: status,
        qualifications: "معلومات اعتماد اصطناعية للاختبار فقط",
        certifications: ["شهادة تجريبية"],
        yearsOfExperience: 1 + ((doctorIndex * 7) % 35),
        licenseNumber: `SEED-LICENSE-${String(doctorIndex).padStart(4, "0")}`,
        avatarUrl: `/avatars/doctor-${((doctorIndex - 1) % 6) + 1}.svg`,
      };
      doctors.push(doctor);
      specialtyDoctors.push(doctor);
    }
    doctorsBySpecialty.set(specialty, specialtyDoctors);
  }

  const approvedDoctors = doctors.filter(
    (doctor) => doctor.verificationStatus === "approved",
  );
  const doctorById = new Map(doctors.map((doctor) => [doctor.id, doctor]));
  const patients = Array.from({ length: PATIENT_COUNT }, (_, index) => {
    const id = stableId("patient", index + 1);
    const assignmentCount = 1 + (index % 3);
    const firstDoctor = index === 0 ? 0 : hashIndex(id, approvedDoctors.length);
    const assignedDoctorIds = Array.from(
      { length: assignmentCount },
      (_, offset) => approvedDoctors[(firstDoctor + offset * 37) % approvedDoctors.length].id as string,
    );
    return {
      id,
      email: `patient-${String(index + 1).padStart(5, "0")}${SEED_EMAIL_DOMAIN}`,
      passwordHash,
      name: fakerAR.person.fullName(),
      role: "patient",
      age: 18 + ((index * 13) % 70),
      gender: (["male", "female", "other"] as const)[index % 3],
      assignedDoctorIds: [...new Set(assignedDoctorIds)],
      avatarUrl: `/avatars/patient-${((index) % 4) + 1}.svg`,
    };
  });
  const admin = {
    id: stableId("admin", 1),
    email: `admin${SEED_EMAIL_DOMAIN}`,
    passwordHash,
    name: "مشرف تجريبي",
    role: "admin",
    avatarUrl: "/default-avatar.svg",
  };
  await insertInBatches(UserModel, [admin, ...doctors, ...patients]);

  const placeholderImage = makePlaceholderSvg();
  await getStorage().put(SEED_PLACEHOLDER_KEY, placeholderImage, "image/svg+xml");
  const placeholderUrl = await getStorage().getSignedUrl(SEED_PLACEHOLDER_KEY, 3600);
  const placeholderSize = placeholderImage.length;
  const scans: Array<Record<string, unknown>> = [];
  const reviews: Array<Record<string, unknown>> = [];
  const notifications: Array<Record<string, unknown>> = [];
  const anchorTimestamp = ANCHOR_DATE.getTime();

  for (let index = 0; index < SCAN_COUNT; index++) {
    const scanId = stableId("scan", index + 1);
    const patient = patients[index % patients.length];
    const patientId = patient.id as string;
    const doctorId = (patient.assignedDoctorIds as string[])[0];
    const specialty = doctorById.get(doctorId)?.specialty as string;
    const scanType = scanTypes[index % scanTypes.length];
    const uploadedAt = dateBeforeAnchor((index * 17) % 180);
    const result = sampleResult(index, specialty);
    const approvalStatus = index % 20 === 0 ? "pending" : index % 17 === 0 ? "rejected" : "approved";

    scans.push({
      id: scanId,
      isDemoResult: true,
      patientId,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      scanType: scanType.scanType,
      kind: scanType.kind,
      uploadedAt,
      imageUrl: placeholderUrl,
      storageKey: SEED_PLACEHOLDER_KEY,
      mimeType: "image/svg+xml",
      fileSize: placeholderSize,
      status: index % 25 === 0 ? "pending" : "completed",
      result,
      specialty,
      approvalStatus,
      version: 1,
      createdAt: new Date(anchorTimestamp - ((index * 17) % 180) * 86_400_000),
      updatedAt: new Date(anchorTimestamp - ((index * 17) % 180) * 86_400_000),
    });

    if (index % 3 === 0) {
      const reviewIndex = reviews.length + 1;
      const status = reviewStatuses[reviewIndex % reviewStatuses.length];
      reviews.push({
        id: stableId("review", reviewIndex),
        scanId,
        patientId,
        reviewerId: doctorId,
        reviewerName: doctorById.get(doctorId)?.name,
        status,
        result,
        doctorNotes: "ملاحظة تجريبية فقط.",
        additionalTests: status === "additional_information_required" ? ["فحص تجريبي"] : [],
        reviewedAt: dateBeforeAnchor((index * 17) % 170),
      });
    }

    if (index % 5 === 0) {
      notifications.push({
        id: stableId("notification", notifications.length + 1),
        recipientId: patientId,
        type: index % 3 === 0 ? "scan_reviewed" : "upload",
        title: "تنبيه تجريبي",
        message: "هذا إشعار اصطناعي لاختبار التطبيق فقط.",
        relatedEntity: "scan",
        relatedId: scanId,
        read: index % 4 !== 0,
        createdAt: uploadedAt,
      });
    }
  }

  const conversations = patients.map((patient, index) => {
    const patientId = patient.id as string;
    const doctorId = (patient.assignedDoctorIds as string[])[0];
    const messageCount = 5 + (index % 46);
    const messages = Array.from({ length: messageCount }, (_, messageIndex) => {
      const fromPatient = messageIndex % 2 === 0;
      return {
        id: stableId(`message-${index + 1}`, messageIndex + 1),
        senderId: fromPatient ? patientId : doctorId,
        senderRole: fromPatient ? "patient" : "doctor",
        recipientDoctorId: doctorId,
        text: `رسالة تجريبية ${messageIndex + 1} - لا تحتوي بيانات طبية حقيقية.`,
        sentAt: dateBeforeAnchor((index + messageIndex * 9) % 180),
      };
    });
    return {
      patientId,
      messages,
      readByDoctorAt: dateBeforeAnchor(index % 180),
      readByPatientAt: index % 2 === 0 ? dateBeforeAnchor(index % 180) : undefined,
    };
  });

  await insertInBatches(MedicalScanModel, scans);
  await insertInBatches(DiagnosisReviewModel, reviews);
  await insertInBatches(ConversationModel, conversations, 100);
  await insertInBatches(NotificationModel, notifications);

  console.log(`Seeded ${doctors.length} doctors across ${SPECIALTY_KEYS.length} specialties.`);
  console.log(`Seeded ${patients.length} patients, ${scans.length} scans, ${reviews.length} reviews.`);
  console.log(`Seeded ${conversations.length} conversations and ${notifications.length} notifications.`);
  console.log(`Admin: admin${SEED_EMAIL_DOMAIN}`);
  console.log(`Patient: patient-00001${SEED_EMAIL_DOMAIN}`);
  for (const specialty of SPECIALTY_KEYS) {
    const doctor = doctorsBySpecialty.get(specialty)?.[0];
    console.log(`${getSpecialtyLabel(specialty)}: ${doctor?.email}`);
  }
}

async function main(): Promise<void> {
  if (process.env.NODE_ENV === "production") {
    throw new SeedScriptError(
      "لا يُسمح بتشغيل أداة البيانات التجريبية في بيئة الإنتاج.",
    );
  }
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new SeedScriptError(
      "اضبط MONGODB_URI لقاعدة تطوير أو staging معزولة.",
    );
  }
  const seedPassword = process.env.SEED_PASSWORD;
  if (!seedPassword || seedPassword.length < 12) {
    throw new SeedScriptError(
      "اضبط SEED_PASSWORD على كلمة مرور لا تقل عن 12 حرفاً.",
    );
  }
  if (!/^mongodb(\+srv)?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?=[:/]|$)/i.test(mongoUri) &&
      process.env.SEED_ALLOW_REMOTE_MONGODB !== "true") {
    throw new SeedScriptError(
      "يتطلب تعبئة قاعدة MongoDB البعيدة ضبط SEED_ALLOW_REMOTE_MONGODB=true.",
    );
  }

  const connected = await connectDatabase(mongoUri, false, false);
  if (!connected) {
    throw new SeedScriptError("تعذر الاتصال بقاعدة البيانات المحددة.");
  }
  initializeStorage(createStorageAdapterFromEnv(process.env, false));
  const existingUsers = await UserModel.countDocuments()
    .where("email")
    .regex(/@seed\.test$/i);
  const existingScans = await MedicalScanModel.countDocuments({ id: /^seed-/ });
  if (process.argv.includes("--reset")) {
    await deleteSeedData();
  } else if (existingUsers || existingScans) {
    console.log("Seed fixtures already exist; re-run with --reset to rebuild them.");
    return;
  }

  await seedData(seedPassword);
}

const invokedPath = process.argv[1]
  ? pathToFileURL(resolve(process.argv[1])).href
  : "";

if (import.meta.url === invokedPath) {
  main()
    .catch((error: unknown) => {
      console.error(
        error instanceof SeedScriptError
          ? error.message
          : "تعذر إنشاء البيانات التجريبية. تحقق من إعدادات الاتصال والتخزين.",
      );
      process.exitCode = 1;
    })
    .finally(async () => {
      await mongoose.disconnect();
    });
}
