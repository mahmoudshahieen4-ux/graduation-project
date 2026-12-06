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

/**
 * S3-Compatible Storage Adapter (Production)
 * 
 * To use this adapter:
 * 1. npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
 * 2. Set environment variables:
 *    - AWS_REGION (or S3_REGION)
 *    - AWS_ACCESS_KEY_ID (or S3_ACCESS_KEY_ID)
 *    - AWS_SECRET_ACCESS_KEY (or S3_SECRET_ACCESS_KEY)
 *    - S3_BUCKET_NAME
 *    - S3_ENDPOINT (optional, for Cloudflare R2 / MinIO / DigitalOcean Spaces)
 * 3. Initialize with: initializeStorage(new S3StorageAdapter())
 * 
 * Example for Cloudflare R2:
 *   S3_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
 *   S3_BUCKET_NAME=medical-diagnosis-files
 *   S3_REGION=auto
 * 
 * Example for AWS S3:
 *   AWS_REGION=us-east-1
 *   S3_BUCKET_NAME=medical-diagnosis-files
 * 
 * This class is provided as a template. Uncomment and install dependencies when needed.
 */
/*
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl as getS3SignedUrl } from "@aws-sdk/s3-request-presigner";

export class S3StorageAdapter implements StorageAdapter {
  private client: S3Client;
  private bucketName: string;
  
  constructor(config?: {
    region?: string;
    endpoint?: string;
    credentials?: { accessKeyId: string; secretAccessKey: string };
    bucketName?: string;
  }) {
    const region = config?.region || process.env.S3_REGION || process.env.AWS_REGION || "us-east-1";
    const endpoint = config?.endpoint || process.env.S3_ENDPOINT;
    const accessKeyId = config?.credentials?.accessKeyId || process.env.S3_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = config?.credentials?.secretAccessKey || process.env.S3_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
    
    this.bucketName = config?.bucketName || process.env.S3_BUCKET_NAME || "";
    
    if (!this.bucketName) {
      throw new Error("S3_BUCKET_NAME environment variable is required");
    }
    
    if (!accessKeyId || !secretAccessKey) {
      throw new Error("S3 credentials are required (S3_ACCESS_KEY_ID and S3_SECRET_ACCESS_KEY)");
    }
    
    this.client = new S3Client({
      region,
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      // For S3-compatible services that don't use path-style requests
      forcePathStyle: !!endpoint,
    });
  }
  
  async put(key: string, data: Buffer, mimeType: string): Promise<void> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      Body: data,
      ContentType: mimeType,
      // Optional: add metadata
      Metadata: {
        uploadedAt: new Date().toISOString(),
      },
    });
    
    await this.client.send(command);
  }
  
  async get(key: string): Promise<Buffer | null> {
    try {
      const command = new GetObjectCommand({
        Bucket: this.bucketName,
        Key: key,
      });
      
      const response = await this.client.send(command);
      
      if (!response.Body) {
        return null;
      }
      
      // Convert stream to buffer
      const chunks: Uint8Array[] = [];
      for await (const chunk of response.Body as any) {
        chunks.push(chunk);
      }
      return Buffer.concat(chunks);
    } catch (error: any) {
      if (error.name === "NoSuchKey") {
        return null;
      }
      throw error;
    }
  }
  
  async delete(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
    
    await this.client.send(command);
  }
  
  async getSignedUrl(key: string, expiresIn: number): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
    
    // Generate presigned URL that expires after expiresIn seconds
    return await getS3SignedUrl(this.client, command, { expiresIn });
  }
  
  async exists(key: string): Promise<boolean> {
    try {
      const command = new HeadObjectCommand({
        Bucket: this.bucketName,
        Key: key,
      });
      
      await this.client.send(command);
      return true;
    } catch (error: any) {
      if (error.name === "NotFound" || error.name === "NoSuchKey") {
        return false;
      }
      throw error;
    }
  }
}
*/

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
