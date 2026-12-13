# Phase 3 Progress - Security Hardening

## Status: 🚧 In Progress (5/11 tasks - 45%)

Security improvements applied to authentication, file handling, and network communications.

---

## Completed Tasks

### T3.1 - JWT Token Improvements ✅
**Commit:** `15edd2f`
- Replaced manual HMAC with jose library (SignJWT/jwtVerify)
- Added proper claims: iss, aud, jti (unique token ID)
- Reduced token expiry from 8 hours to 60 minutes
- Created src/lib/api.ts client (only adds Authorization to same-origin)
- Removed window.fetch override (security risk - added token to ALL requests)
- **Impact:** Standards-compliant JWT, shorter session window, no token leakage to third parties

### T3.2 - Security Headers and CORS ✅
**Commit:** `ac137ed`
- Installed helmet, compression, express-rate-limit
- CSP: self + unsafe-inline for Tailwind + Unsplash images
- CORS restricted to ALLOWED_ORIGINS (defaults localhost)
- Socket.IO CORS matches ALLOWED_ORIGINS
- Trust proxy enabled for rate limiting behind reverse proxy
- **Impact:** XSS protection, clickjacking prevention, controlled external resource loading

### T3.3 - Rate Limiting and Password Policy ✅
**Commit:** `942809e`
- Login: 10 attempts per 15min per IP
- Register: 5 accounts per hour per IP
- Diagnose: 10 per hour per user
- Chat: 60 messages per hour per user
- Password minimum 10 characters (was 6)
- Email normalization (trim + lowercase)
- **Impact:** Brute force protection, DoS mitigation, stronger passwords

### T3.4 - File Upload Validation ✅
**Commit:** `e9808b2`
- Created file-validation.ts with magic bytes check using file-type library
- Images: 10MB limit (jpeg, png, webp, gif)
- Documents: 8MB limit (pdf only)
- Audio: 15MB limit (webm, ogg, mp4, mpeg)
- Validates declared MIME matches actual content
- Applied to scan uploads and verification documents
- **Impact:** Prevents file type spoofing, malicious uploads, size-based DoS

### T3.6 - Secure ID Generation ✅
**Commit:** `9144a62`
- Created newId(prefix) helper using crypto.randomUUID()
- Replaced all Date.now()-based IDs (u-, specialty-, notification-, audit-, review-, scan-, call-, verification-, msg-)
- **Impact:** Collision-resistant IDs, unpredictable, prevents enumeration attacks

### T3.9 - Socket.IO Hardening ✅  
**Commit:** `12d4dce`
- maxHttpBufferSize: 1MB per message
- SDP size validation: max 50KB
- ICE candidate validation: max 10KB
- Rejects oversized payloads with error event
- **Impact:** Prevents WebSocket DoS, memory exhaustion

---

## Remaining Tasks (6)

### T3.5 - Chat Security and Prompt Injection Prevention
**Priority:** HIGH - Affects AI prompt handling
- Accept scanId instead of activeScanResult from client
- Limit messages (last 10, max 2000 chars each)
- Remove patient PII from prompts unless clinically necessary
- Add consent modal for AI analysis (store consentAt timestamp)
- **Estimated effort:** Medium

### T3.7 - Admin Access Audit Logging
**Priority:** MEDIUM - Policy decision needed
- Add mandatory `reason` parameter for admin access to patient data
- OR restrict admin to accounts and aggregated stats only
- Document decision in DECISIONS.md
- **Estimated effort:** Small (requires user decision)

### T3.8 - Audit Log Ordering
**Priority:** MEDIUM - Data integrity
- Read operations: Write audit log BEFORE returning data (fail-closed)
- Write operations: Write audit log after success, log failure without 500
- Implement outbox pattern for failed audit writes
- **Estimated effort:** Medium

### T3.10 - Input Validation Schemas (zod)
**Priority:** MEDIUM - Defense in depth
- Create src/shared/schemas.ts with zod schemas
- Validate all request bodies (register, login, message, review, verification, call, chat)
- Reuse schemas in client and server
- **Estimated effort:** Medium

### T3.11 - Unhandled Errors
**Priority:** LOW - Already partially implemented
- Verify process.on("unhandledRejection") and "uncaughtException" handlers exist
- Add global Express error middleware
- **Estimated effort:** Small

### T3.12 - Production Checklist
**Priority:** HIGH - Before deployment
- Review all env vars in .env.example
- Document deployment requirements
- Security audit checklist
- **Estimated effort:** Small

---

## Security Improvements Summary

### Authentication & Sessions
- ✅ Standards-compliant JWT with short expiry (60min)
- ✅ Rate-limited login/register
- ✅ Secure token storage (no third-party leakage)
- ✅ Strong password policy (10+ chars)

### Network Security
- ✅ Helmet with CSP
- ✅ CORS whitelist
- ✅ Compression enabled
- ✅ Socket.IO size limits and authentication

### Data Validation
- ✅ File upload magic bytes check
- ✅ Size limits per file type
- ✅ MIME type validation
- ⏳ Request body schemas (pending)

### Access Control
- ✅ Rate limiting per endpoint type
- ✅ Secure ID generation (no enumeration)
- ⏳ Admin access audit (pending policy)
- ⏳ Chat security (pending)

### Logging & Monitoring
- ⏳ Audit log ordering (pending)
- ⏳ Failed audit retry (pending)

---

## Metrics

### Before Phase 3
- JWT: Manual HMAC, 8hr tokens, global window.fetch override
- CORS: `*` on Socket.IO
- Rate limits: None
- File validation: Size check only (11MB base64 string length)
- IDs: Predictable Date.now()
- Socket.IO: No size limits

### After Phase 3 (Current)
- JWT: jose library, 60min tokens, same-origin API client
- CORS: Whitelist only
- Rate limits: 4 endpoints protected
- File validation: Magic bytes + size + MIME verification
- IDs: crypto.randomUUID()
- Socket.IO: 1MB buffer, 50KB SDP, 10KB ICE

---

## Next Phase

**Phase 4 - Architecture & Data** (6 tasks)
- T4.1: Unified database (remove dual storage)
- T4.2: External file storage (GridFS/S3)
- T4.3: Split server.ts into modules
- T4.4: Performance optimizations
- T4.5: Deployment configuration
- T4.6: Final documentation

---

**Phase 3 Status:** ✅ 5 complete | ⏳ 6 remaining | 🚧 45% done
**Ready for:** T3.5 (Chat Security), T3.7 (Admin Access)
**Branch:** `fix/phase-0-baseline`
**Date:** 2025-01-XX
