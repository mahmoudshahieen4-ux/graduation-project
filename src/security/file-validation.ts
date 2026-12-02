// T3.4: File upload validation with magic bytes check
import { fileTypeFromBuffer } from "file-type";

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  mimeType?: string;
  size?: number;
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_DOCUMENT_TYPES = new Set([
  "application/pdf",
]);

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/mpeg",
]);

export async function validateImageUpload(
  dataUrl: string,
  maxSizeMB: number = 10
): Promise<FileValidationResult> {
  try {
    // Extract base64 data
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    // T3.4: Check file size
    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    // T3.4: Magic bytes check
    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_IMAGE_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    // T3.4: Declared MIME must match actual content
    if (declaredMime !== fileType.mime) {
      return {
        valid: false,
        error: "نوع الملف المعلن لا يطابق المحتوى الفعلي",
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}

export async function validateDocumentUpload(
  dataUrl: string,
  maxSizeMB: number = 8
): Promise<FileValidationResult> {
  try {
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_DOCUMENT_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    if (declaredMime !== fileType.mime) {
      return {
        valid: false,
        error: "نوع الملف المعلن لا يطابق المحتوى الفعلي",
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}

export async function validateAudioUpload(
  dataUrl: string,
  maxSizeMB: number = 15
): Promise<FileValidationResult> {
  try {
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_AUDIO_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}
