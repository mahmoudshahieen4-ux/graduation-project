/**
 * Step 2.3: Object Storage Service
 * 
 * Abstracts file storage behind an interface that works with:
 * - Local disk (development)
 * - S3-compatible storage (production: AWS S3, Cloudflare R2, MinIO)
 * 
 * Files are stored with metadata (key, mimeType, size) in DB,
 * and actual bytes in object storage.
 */

import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl as getS3SignedUrl } from "@aws-sdk/s3-request-presigner";

export interface StorageAdapter {
  /**
   * Store a file and return its storage key
   */
  put(key: string, data: Buffer, mimeType: string): Promise<void>;
  
  /**
   * Retrieve a file by its key
   */
  get(key: string): Promise<Buffer | null>;
  
  /**
   * Delete a file by its key
   */
  delete(key: string): Promise<void>;
  
  /**
   * Generate a signed URL for secure file access (for production S3)
   * Local adapter returns direct path
   */
  getSignedUrl(key: string, expiresIn: number): Promise<string>;
  
  /**
   * Check if a file exists
   */
  exists(key: string): Promise<boolean>;
}

/**
 * Local Disk Storage Adapter (Development)
 */
export class LocalDiskAdapter implements StorageAdapter {
  private basePath: string;
  
  constructor(basePath: string = "./data/uploads") {
    this.basePath = path.resolve(basePath);
  }
  
  private getFilePath(key: string): string {
    // Prevent directory traversal attacks
    const sanitizedKey = key.replace(/\.\./g, "").replace(/^\/+/, "");
    return path.join(this.basePath, sanitizedKey);
  }
  
  async put(key: string, data: Buffer, mimeType: string): Promise<void> {
    const filePath = this.getFilePath(key);
    const dir = path.dirname(filePath);
    
    // Ensure directory exists
    await fs.mkdir(dir, { recursive: true });
    
    // Write file
    await fs.writeFile(filePath, data);
    
    // Write metadata file alongside
    const metaPath = `${filePath}.meta.json`;
    await fs.writeFile(
      metaPath,
      JSON.stringify({ key, mimeType, size: data.length, createdAt: new Date().toISOString() }),
      "utf8"
    );
  }
  
  async get(key: string): Promise<Buffer | null> {
    const filePath = this.getFilePath(key);
    
    try {
      return await fs.readFile(filePath);
    } catch (error: any) {
      if (error.code === "ENOENT") {
        return null;
      }
      throw error;
    }
  }
  
  async delete(key: string): Promise<void> {
    const filePath = this.getFilePath(key);
    const metaPath = `${filePath}.meta.json`;
    
    try {
      await fs.unlink(filePath);
      await fs.unlink(metaPath).catch(() => {}); // Ignore if meta doesn't exist
    } catch (error: any) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
  }
  
  async getSignedUrl(key: string, expiresIn: number): Promise<string> {
    // For local development, return a direct path
    // In production with S3, this would generate a presigned URL
    return `/api/storage/${encodeURIComponent(key)}`;
  }
  
  async exists(key: string): Promise<boolean> {
    const filePath = this.getFilePath(key);
    
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
}

export class S3StorageAdapter implements StorageAdapter {
  private readonly client: S3Client;
  private readonly bucketName: string;

  constructor(env: NodeJS.ProcessEnv = process.env) {
    this.bucketName = env.S3_BUCKET_NAME?.trim() || "";
    if (!this.bucketName) {
      throw new Error("S3_BUCKET_NAME is required for S3 object storage.");
    }

    const accessKeyId = env.S3_ACCESS_KEY_ID || env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = env.S3_SECRET_ACCESS_KEY || env.AWS_SECRET_ACCESS_KEY;
    if (Boolean(accessKeyId) !== Boolean(secretAccessKey)) {
      throw new Error("Both S3 access key and secret key must be configured together.");
    }

    const endpoint = env.S3_ENDPOINT?.trim() || undefined;
    if (endpoint && !accessKeyId) {
      throw new Error("S3-compatible endpoints require explicit access key credentials.");
    }
    this.client = new S3Client({
      region: env.S3_REGION || env.AWS_REGION || "us-east-1",
      endpoint,
      ...(accessKeyId && secretAccessKey
        ? { credentials: { accessKeyId, secretAccessKey } }
        : {}),
      forcePathStyle: Boolean(endpoint),
    });
  }

  async put(key: string, data: Buffer, mimeType: string): Promise<void> {
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucketName,
        Key: key,
        Body: data,
        ContentType: mimeType,
      }),
    );
  }

  async get(key: string): Promise<Buffer | null> {
    try {
      const response = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucketName, Key: key }),
      );
      if (!response.Body) return null;
      return Buffer.from(await response.Body.transformToByteArray());
    } catch (error) {
      if (this.isNotFound(error)) return null;
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucketName, Key: key }),
    );
  }

  async getSignedUrl(key: string, expiresIn: number): Promise<string> {
    const boundedExpiry = Math.min(Math.max(Math.floor(expiresIn), 1), 604_800);
    return getS3SignedUrl(
      this.client,
      new GetObjectCommand({ Bucket: this.bucketName, Key: key }),
      { expiresIn: boundedExpiry },
    );
  }

  async exists(key: string): Promise<boolean> {
    try {
      await this.client.send(
        new HeadObjectCommand({ Bucket: this.bucketName, Key: key }),
      );
      return true;
    } catch (error) {
      if (this.isNotFound(error)) return false;
      throw error;
    }
  }

  private isNotFound(error: unknown): boolean {
    if (!error || typeof error !== "object") return false;
    const candidate = error as {
      name?: string;
      $metadata?: { httpStatusCode?: number };
    };
    return candidate.name === "NoSuchKey" ||
      candidate.name === "NotFound" ||
      candidate.$metadata?.httpStatusCode === 404;
  }
}

export function createStorageAdapterFromEnv(
  env: NodeJS.ProcessEnv = process.env,
  isProduction = env.NODE_ENV === "production",
): StorageAdapter {
  const driver = env.STORAGE_DRIVER?.trim().toLowerCase();
  if (driver === "s3" || (!driver && env.S3_BUCKET_NAME)) {
    return new S3StorageAdapter(env);
  }
  if (driver && driver !== "local") {
    throw new Error("STORAGE_DRIVER must be either 'local' or 's3'.");
  }
  if (isProduction) {
    throw new Error("Production requires S3 storage; configure STORAGE_DRIVER=s3 and S3_BUCKET_NAME.");
  }
  return new LocalDiskAdapter(env.UPLOADS_DIR || "./data/uploads");
}

/**
 * Generate a unique storage key for a file
 */
export function generateStorageKey(prefix: string, extension: string): string {
  const timestamp = Date.now();
  const random = crypto.randomBytes(8).toString("hex");
  return `${prefix}/${timestamp}-${random}.${extension}`;
}

/**
 * Extract file extension from mime type
 */
export function getExtensionFromMimeType(mimeType: string): string {
  const mimeToExt: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "application/pdf": "pdf",
    "application/json": "json",
    "text/plain": "txt",
  };
  
  return mimeToExt[mimeType.toLowerCase()] || "bin";
}

/**
 * Parse base64 data URL and extract buffer + mime type
 */
export function parseDataUrl(dataUrl: string): { buffer: Buffer; mimeType: string } | null {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    return null;
  }
  
  const mimeType = match[1];
  const base64Data = match[2];
  const buffer = Buffer.from(base64Data, "base64");
  
  return { buffer, mimeType };
}

/**
 * Global storage instance (can be swapped for S3 in production)
 */
let storageInstance: StorageAdapter | null = null;

export function initializeStorage(adapter?: StorageAdapter): void {
  storageInstance = adapter || new LocalDiskAdapter();
}

export function getStorage(): StorageAdapter {
  if (!storageInstance) {
    // Auto-initialize with local disk adapter
    initializeStorage();
  }
  return storageInstance!;
}
