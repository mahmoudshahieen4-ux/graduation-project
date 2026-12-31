import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { UserModel } from "../src/models/index.ts";
import { UserRole } from "../src/types.ts";

dotenv.config({ quiet: true, override: false });

interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: UserRole.ADMIN;
  avatarUrl: string;
  passwordHash: string;
}

interface ExistingUser {
  role: string;
}

export interface AdminBootstrapDependencies {
  connect(uri: string): Promise<void>;
  disconnect(): Promise<void>;
  findByEmail(email: string): Promise<ExistingUser | null>;
  hashPassword(password: string, rounds: number): Promise<string>;
  createUser(user: AdminUserRecord): Promise<void>;
}

export class AdminBootstrapError extends Error {}

const databaseDependencies: AdminBootstrapDependencies = {
  async connect(uri) {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
    await UserModel.createIndexes();
  },
  async disconnect() {
    await mongoose.disconnect();
  },
  async findByEmail(email) {
    return UserModel.findOne().where("email", email).select("role").lean();
  },
  hashPassword(password, rounds) {
    return bcrypt.hash(password, rounds);
  },
  async createUser(user) {
    await UserModel.create(user);
  },
};

function createUserId(): string {
  return `u-${Date.now()}-${randomBytes(4).toString("hex")}`;
}

export async function bootstrapAdmin(
  env: NodeJS.ProcessEnv,
  dependencies: AdminBootstrapDependencies = databaseDependencies,
): Promise<"created" | "already exists"> {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD;
  const name = env.ADMIN_NAME?.trim();
  const mongoUri = env.MONGODB_URI?.trim();

  if (!email || !password || !name || !mongoUri) {
    throw new AdminBootstrapError(
      "يجب ضبط ADMIN_EMAIL وADMIN_PASSWORD وADMIN_NAME وMONGODB_URI.",
    );
  }
  if (password.length < 12) {
    throw new AdminBootstrapError(
      "يجب ألا يقل طول كلمة مرور المسؤول عن 12 حرفاً.",
    );
  }

  let connectionAttempted = false;
  try {
    connectionAttempted = true;
    try {
      await dependencies.connect(mongoUri);
    } catch {
      throw new AdminBootstrapError(
        "تعذر الاتصال بقاعدة البيانات. تحقق من MONGODB_URI وإعدادات الشبكة.",
      );
    }

    try {
      const existing = await dependencies.findByEmail(email);
      if (existing) {
        if (existing.role === UserRole.ADMIN) return "already exists";
        throw new AdminBootstrapError(
          "البريد الإلكتروني مستخدم لحساب ليس حساب مسؤول.",
        );
      }

      const user: AdminUserRecord = {
        id: createUserId(),
        email,
        name,
        role: UserRole.ADMIN,
        avatarUrl: "/default-avatar.svg",
        passwordHash: await dependencies.hashPassword(password, 12),
      };

      await dependencies.createUser(user);
      return "created";
    } catch (error) {
      if (error instanceof AdminBootstrapError) throw error;
      throw new AdminBootstrapError(
        "تعذر إنشاء حساب المسؤول. تحقق من اتصال قاعدة البيانات.",
      );
    }
  } finally {
    if (connectionAttempted) await dependencies.disconnect();
  }
}

const invokedPath = process.argv[1]
  ? pathToFileURL(resolve(process.argv[1])).href
  : "";

if (import.meta.url === invokedPath) {
  bootstrapAdmin(process.env)
    .then((result) => {
      console.log(result === "already exists" ? "Admin already exists." : "Admin created.");
    })
    .catch((error: unknown) => {
      console.error(
        error instanceof AdminBootstrapError
          ? error.message
          : "تعذر إنشاء حساب المسؤول.",
      );
      process.exitCode = 1;
    });
}
