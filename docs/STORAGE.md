# Object Storage System

## Overview

Phase 2.3 implementation: Medical scan images and verification documents are stored in object storage instead of base64 in the database.

## Architecture

### Storage Adapters

The system uses the **StorageAdapter** interface with two implementations:

1. **LocalDiskAdapter** (Development)
   - Stores files in `data/uploads/` directory
   - Writes metadata alongside files in `.meta.json`
   - Returns `/api/storage/:key` URLs
   - Directory traversal protection built-in

2. **S3StorageAdapter** (Production)
   - Compatible with AWS S3, Cloudflare R2, MinIO, DigitalOcean Spaces
   - Generates presigned URLs with configurable expiry
   - Uses server-side AWS SDK credentials or the host's workload identity
   - Production startup fails unless S3 storage is configured

### Database Schema

#### MedicalScan
```typescript
{
  // New storage fields (Step 2.3)
  storageKey?: string;      // e.g., "scans/1704067200000-a1b2c3d4.jpg"
  mimeType?: string;        // e.g., "image/jpeg"
  fileSize?: number;        // bytes
  
  // Legacy field (backward compatibility)
  imageUrl?: string;        // base64 data URL (old scans)
}
```

#### DoctorVerification
```typescript
{
  documents: [{
    name: string;
    mimeType: string;
    // New storage fields
    storageKey?: string;
    fileSize?: number;
    // Legacy field
    dataUrl?: string;       // base64 data URL (old docs)
  }]
}
```

## API Endpoints

### Upload Endpoints

**POST /api/scans/raw** (Manual upload without AI)
- Accepts: `{ patientId, scanType, imageUrl: "data:image/jpeg;base64,...", specialty }`
- Magic-byte validation applied
- Stores file in object storage
- Returns scan with signed URL in `imageUrl` field

**POST /api/diagnose** (Upload with AI analysis)
- Same flow as above but triggers Gemini analysis
- File stored in object storage before analysis
- Returns scan with AI results + signed URL

### Download Endpoint

**GET /api/storage/:key**
- Requires authentication
- Ownership checks:
  - Scan images: patient or assigned doctor can access
  - Verification docs: doctor who uploaded or admins
- Returns file with appropriate `Content-Type`
- 1-hour browser cache

### Listing Endpoints

**GET /api/scans**
- Returns scans with temporary signed URLs injected
- URLs expire after 1 hour
- Uses `injectScanUrlsArray()` helper

## Security

### Magic-Byte Validation
Still enforced **before** storage via `validateImageUpload()`:
- Checks actual file type matches declared type
- Prevents executable uploads
- Size limit: 10MB per file

### Ownership Checks
Enforced at `/api/storage/:key`:
- Scan images: `hasPatientAccess(authUser, scan.patientId)`
- Verification docs: doctor or admin only

### Signed URLs
- LocalDiskAdapter: returns `/api/storage/:key` (checked on each request)
- S3StorageAdapter: generates presigned URLs with the requested expiry, capped at 7 days
- Keep buckets private and configure provider-side encryption at rest and lifecycle/retention policies

### Rate Limiting
Upload endpoints use `uploadLimiter` (Step 1.6)

## Migration

### Script: `scripts/migrate-to-storage.ts`

Migrates existing base64 data to object storage:

```bash
npx ts-node scripts/migrate-to-storage.ts
```

**What it does:**
1. Finds all MedicalScans with `imageUrl` but no `storageKey`
2. Parses base64 data URLs
3. Stores files in object storage
4. Updates database with `storageKey`, `mimeType`, `fileSize`
5. Removes old `imageUrl` field
6. Same process for DoctorVerification documents

**Safety:**
- Skips external URLs (non-base64)
- Reports failed migrations
- Preserves data on parse errors

**Run after:**
- Deploying Phase 2.3 code
- Before removing legacy base64 handling

## Production Setup

### Using AWS S3

Set these server-side environment variables:
```env
STORAGE_DRIVER=s3
AWS_REGION=us-east-1
S3_BUCKET_NAME=medical-diagnosis-files
```

Use a host-provided IAM role/workload identity where available instead of long-lived access keys. If static credentials are required, configure `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY` in the deployment secret store, never in the frontend or repository.

### Using Cloudflare R2

1. Same dependencies as AWS S3

2. Environment variables:
```env
STORAGE_DRIVER=s3
S3_REGION=auto
S3_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
S3_ACCESS_KEY_ID=<r2-access-key>
S3_SECRET_ACCESS_KEY=<r2-secret-key>
S3_BUCKET_NAME=medical-diagnosis-files
```

3. Configure the values in the server's environment/secret store.

### Using MinIO (Self-hosted)

```env
S3_REGION=us-east-1
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY_ID=minioadmin
S3_SECRET_ACCESS_KEY=minioadmin
S3_BUCKET_NAME=medical-diagnosis-files
```

## Storage Keys Format

**Scans:** `scans/TIMESTAMP-RANDOM.ext`
- Example: `scans/1704067200000-a1b2c3d4e5f6g7h8.jpg`

**Verifications:** `verifications/TIMESTAMP-RANDOM.ext`
- Example: `verifications/1704067200000-1234567890ab.pdf`

**Benefits:**
- Time-sortable
- Collision-resistant (8 random bytes)
- Self-organizing in S3 (prefix-based partitioning)

## Performance Considerations

### Signed URL Caching
- LocalDiskAdapter: no caching (checked every request)
- S3Adapter: browser caches for 1 hour (`Cache-Control: private, max-age=3600`)

### Database Size Reduction
Before (base64 in DB):
- Average scan: ~2-5 MB in MongoDB
- 1000 scans: ~2-5 GB

After (storage keys):
- Average scan: ~200 bytes in MongoDB
- 1000 scans: ~200 KB
- Actual files: external storage

### Cost (Production)
Cloudflare R2 (recommended):
- Storage: $0.015/GB/month
- Egress: **$0.00** (free)
- Operations: $4.50 per million writes

AWS S3:
- Storage: $0.023/GB/month
- Egress: $0.09/GB (after 100GB free tier)
- Operations: $0.005 per 1000 PUT requests

## Testing

### Local Development
1. Upload a scan via frontend
2. Check `data/uploads/scans/` for file
3. Verify `.meta.json` created
4. Access via browser: image loads from `/api/storage/:key`

### Production
1. Deploy with S3 adapter
2. Upload a scan
3. Check S3 bucket for file
4. Verify signed URL expires after 1 hour
5. Run migration script on existing data

## Troubleshooting

### "Storage key is required"
- Check that `storageKey` field exists in database
- Verify migration script ran successfully

### "File not found"
- Local: check `data/uploads/` directory exists
- S3: verify bucket name and credentials
- Check storage key matches file location

### "Access denied"
- Verify user has access to scan's patient
- For verification docs: must be doctor or admin

### "Failed to parse data URL"
- Check that imageUrl is base64 data URL
- Verify format: `data:image/jpeg;base64,/9j/4AAQ...`
- Use migration script for batch fixes

## Future Enhancements

1. **Thumbnail Generation**
   - Create thumbnails on upload
   - Store as `scans/TIMESTAMP-RANDOM_thumb.jpg`
   - Faster loading in scan lists

2. **CDN Integration**
   - Cloudflare CDN in front of R2
   - Cache images at edge locations
   - Reduce origin requests

3. **Image Optimization**
   - Compress images before storage
   - Convert to WebP format
   - Maintain original + optimized versions

4. **Encryption at Rest**
   - S3 server-side encryption (SSE-S3 or SSE-KMS)
   - Client-side encryption for sensitive data

5. **Automatic Cleanup**
   - Delete files when scans are deleted
   - Scheduled cleanup of orphaned files
   - Archive old scans to cheaper storage tier

## References

- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [MinIO Documentation](https://min.io/docs/minio/linux/index.html)
- [Presigned URLs Best Practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html)
