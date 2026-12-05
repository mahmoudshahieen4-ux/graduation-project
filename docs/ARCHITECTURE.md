# System Architecture

## Overview

Medical Diagnosis System using React (frontend) + Express + Socket.IO (backend) + MongoDB (optional storage).

## Backend Structure

### Entry Point

- **File**: `server.ts` (main server file, ~4700 lines)
  - Express app setup
  - Socket.IO server
  - All route handlers (inline)
  - MongoDB models (minimal schemas)
  - Authentication & authorization middleware
  - File validation
  - Gemini AI integration

### Additional Route Modules

- **File**: `routes/patientRecords.ts`
  - Patient medical history endpoint
  - Patient scans list endpoint
  - Patient diagnoses list endpoint
  - Injected dependencies pattern

## Storage Layer

Currently using **dual storage**:

1. **In-memory** (development): JSON arrays persisted to `data/*.json` files
2. **MongoDB** (optional): Minimal Mongoose models with empty schemas

Collections/Files:

- `users` → User accounts (all roles)
- `scans` → Medical scans with AI results
- `conversations` → Chat conversations metadata
- `messages` → Chat messages
- `notifications` → User notifications
- `calls` → Voice/video call records
- `auditLogs` → Audit trail for security events
- `doctorVerifications` → Doctor verification requests
- `specialties` → Medical specialties catalog

## API Routes

### Authentication & Config

| Method | Path                 | Handler                      | Middleware        | Notes                       |
| ------ | -------------------- | ---------------------------- | ----------------- | --------------------------- |
| POST   | `/api/auth/login`    | inline `server.ts:1186`      | `loginLimiter`    | Email/password login        |
| POST   | `/api/auth/register` | inline `server.ts:1229`      | `registerLimiter` | User registration           |
| POST   | `/api/auth/demo`     | inline `server.ts:1327/1354` | none              | Demo login (dev only)       |
| GET    | `/api/auth/me`       | inline `server.ts:1217`      | `requireAuth`     | Current user profile        |
| GET    | `/api/config`        | inline `server.ts:1223`      | none              | Public config (demoEnabled) |

### Specialties

| Method | Path                   | Handler                 | Middleware                           | Notes                   |
| ------ | ---------------------- | ----------------------- | ------------------------------------ | ----------------------- |
| GET    | `/api/specialties`     | inline `server.ts:1407` | `requireAuth`                        | List active specialties |
| POST   | `/api/specialties`     | inline `server.ts:1416` | `requireAuth`, `requireRoles(ADMIN)` | Create specialty        |
| PATCH  | `/api/specialties/:id` | inline `server.ts:1439` | `requireAuth`, `requireRoles(ADMIN)` | Update specialty        |
| DELETE | `/api/specialties/:id` | inline `server.ts:1468` | `requireAuth`, `requireRoles(ADMIN)` | Soft-delete specialty   |

### Notifications

| Method | Path                               | Handler                 | Middleware    | Notes                     |
| ------ | ---------------------------------- | ----------------------- | ------------- | ------------------------- |
| GET    | `/api/notifications`               | inline `server.ts:1631` | `requireAuth` | List user notifications   |
| POST   | `/api/notifications/:id/read`      | inline `server.ts:1648` | `requireAuth` | Mark notification as read |
| GET    | `/api/notifications/unread-count`  | inline `server.ts:1703` | `requireAuth` | Unread count              |
| GET    | `/api/notifications/by-type/:type` | inline `server.ts:1724` | `requireAuth` | Filter by type            |
| POST   | `/api/notifications/mark-all-read` | inline `server.ts:1747` | `requireAuth` | Mark all as read          |

### Audit Logs

| Method | Path              | Handler                 | Middleware                           | Notes                |
| ------ | ----------------- | ----------------------- | ------------------------------------ | -------------------- |
| GET    | `/api/audit-logs` | inline `server.ts:1619` | `requireAuth`, `requireRoles(ADMIN)` | Admin audit log view |

### Dashboard & Stats

| Method | Path                   | Handler                 | Middleware    | Notes                      |
| ------ | ---------------------- | ----------------------- | ------------- | -------------------------- |
| GET    | `/api/dashboard/stats` | inline `server.ts:1775` | `requireAuth` | Role-based dashboard stats |

### Patients

| Method | Path                                       | Handler                    | Middleware                           | Notes                        |
| ------ | ------------------------------------------ | -------------------------- | ------------------------------------ | ---------------------------- |
| GET    | `/api/patients`                            | inline `server.ts:1902`    | `requireAuth`                        | List patients (doctor/admin) |
| PATCH  | `/api/patients/:id`                        | inline `server.ts:1925`    | `requireAuth`                        | Update patient profile       |
| PATCH  | `/api/patients/:id/assignments`            | inline `server.ts:2004`    | `requireAuth`, `requireRoles(ADMIN)` | Assign doctors to patient    |
| GET    | `/api/patients/:patientId/medical-history` | `routes/patientRecords.ts` | `requireAuth`                        | Patient medical history      |
| GET    | `/api/patients/:patientId/scans`           | `routes/patientRecords.ts` | `requireAuth`                        | Patient scans list           |
| GET    | `/api/patients/:patientId/diagnoses`       | `routes/patientRecords.ts` | `requireAuth`                        | Patient diagnoses            |

### Scans & Diagnosis

| Method | Path                       | Handler                 | Middleware                                   | Notes                         |
| ------ | -------------------------- | ----------------------- | -------------------------------------------- | ----------------------------- |
| GET    | `/api/scans`               | inline `server.ts:2110` | `requireAuth`                                | List scans (filtered by role) |
| POST   | `/api/scans/raw`           | inline `server.ts:2461` | `requireAuth`                                | Upload scan (no AI)           |
| POST   | `/api/diagnose`            | inline `server.ts:2564` | `requireAuth`, `diagnoseLimiter`             | Upload + AI diagnosis         |
| DELETE | `/api/scans/:id`           | inline `server.ts:2177` | `requireAuth`                                | Delete scan (patient only)    |
| PUT    | `/api/scans/:id/diagnosis` | inline `server.ts:2234` | `requireAuth`, `requireRoles(DOCTOR, ADMIN)` | Doctor edits diagnosis        |

### Chat & Messages

| Method | Path                                            | Handler                 | Middleware                   | Notes                       |
| ------ | ----------------------------------------------- | ----------------------- | ---------------------------- | --------------------------- |
| POST   | `/api/chat`                                     | inline `server.ts:2820` | `requireAuth`, `chatLimiter` | Send chat message           |
| GET    | `/api/conversations`                            | inline `server.ts:3986` | `requireAuth`                | List conversations          |
| GET    | `/api/conversations/:patientId/patient-summary` | inline `server.ts:4051` | `requireAuth`                | Patient summary for chat    |
| GET    | `/api/conversations/:patientId/messages`        | inline `server.ts:4107` | `requireAuth`                | List messages               |
| POST   | `/api/conversations/:patientId/messages`        | inline `server.ts:4147` | `requireAuth`                | Send message (new endpoint) |
| POST   | `/api/conversations/:patientId/read`            | inline `server.ts:4261` | `requireAuth`                | Mark conversation as read   |

### Voice/Video Calls

| Method | Path                    | Handler                 | Middleware    | Notes                     |
| ------ | ----------------------- | ----------------------- | ------------- | ------------------------- |
| POST   | `/api/calls`            | inline `server.ts:2942` | `requireAuth` | Initiate call             |
| GET    | `/api/calls/:patientId` | inline `server.ts:3071` | `requireAuth` | List calls for patient    |
| GET    | `/api/calls`            | inline `server.ts:3102` | `requireAuth` | List all calls (filtered) |
| PUT    | `/api/calls/:id`        | inline `server.ts:3161` | `requireAuth` | End call                  |
| DELETE | `/api/calls/:id`        | inline `server.ts:3232` | `requireAuth` | Delete call record        |

### Doctors

| Method | Path               | Handler                 | Middleware                            | Notes                  |
| ------ | ------------------ | ----------------------- | ------------------------------------- | ---------------------- |
| GET    | `/api/doctors`     | inline `server.ts:3345` | `requireAuth`                         | List approved doctors  |
| GET    | `/api/doctors/me`  | inline `server.ts:3363` | `requireAuth`, `requireRoles(DOCTOR)` | Current doctor profile |
| PATCH  | `/api/doctors/:id` | inline `server.ts:3944` | `requireAuth`                         | Update doctor profile  |

### Doctor Verifications

| Method | Path                           | Handler                 | Middleware                            | Notes                        |
| ------ | ------------------------------ | ----------------------- | ------------------------------------- | ---------------------------- |
| GET    | `/api/doctor-verifications/me` | inline `server.ts:3428` | `requireAuth`, `requireRoles(DOCTOR)` | Doctor's verification status |
| POST   | `/api/doctor-verifications`    | inline `server.ts:3446` | `requireAuth`, `requireRoles(DOCTOR)` | Submit verification          |

### Admin

| Method | Path                                           | Handler                 | Middleware                           | Notes                         |
| ------ | ---------------------------------------------- | ----------------------- | ------------------------------------ | ----------------------------- |
| GET    | `/api/admin/stats`                             | inline `server.ts:3575` | `requireAuth`, `requireRoles(ADMIN)` | Admin dashboard stats         |
| GET    | `/api/admin/doctor-verifications`              | inline `server.ts:3598` | `requireAuth`, `requireRoles(ADMIN)` | List all verifications        |
| GET    | `/api/admin/doctor-verifications/:id`          | inline `server.ts:3635` | `requireAuth`, `requireRoles(ADMIN)` | Get verification details      |
| POST   | `/api/admin/doctor-verifications/:id/decision` | inline `server.ts:3663` | `requireAuth`, `requireRoles(ADMIN)` | Approve/reject verification   |
| GET    | `/api/admin/doctors`                           | inline `server.ts:3779` | `requireAuth`, `requireRoles(ADMIN)` | List all doctors (any status) |
| POST   | `/api/admin/doctors/:id/status`                | inline `server.ts:3823` | `requireAuth`, `requireRoles(ADMIN)` | Change doctor status          |

### Static Files

| Method | Path | Handler                 | Middleware | Notes                          |
| ------ | ---- | ----------------------- | ---------- | ------------------------------ |
| GET    | `*`  | inline `server.ts:4704` | none       | Serves React SPA in production |

## Middleware

### Authentication

- **`requireAuth`** (`server.ts`): Verifies JWT from `Authorization: Bearer <token>`, loads user into `req.authUser`
- **`requireRoles(...roles)`** (`server.ts`): Checks `req.authUser.role` matches one of the provided roles

### Authorization Helpers

- **`canAccessPatient(authUser, patientId)`** (`src/security/access-control.ts`): Checks if user can access patient data
- **`canAccessCall(authUser, call)`** (`src/security/access-control.ts`): Checks if user can access call record
- **`isScanAccessibleToDoctor(authUser, scan)`** (`server.ts`): Specialty-based scan filtering for doctors

### Rate Limiting

- **`loginLimiter`**: 10 requests per 15 min per IP
- **`registerLimiter`**: 5 requests per hour per IP
- **`diagnoseLimiter`**: 20 requests per hour per user
- **`chatLimiter`**: 100 messages per 15 min per user

### Validation

- **Zod schemas** (`src/shared/schemas.ts`): Used for request body validation in some routes
- **File validation** (`src/security/file-validation.ts`): Magic byte checks for image/document/audio uploads

## Socket.IO Events

### Server → Client

- `notification:new` → room `user:<userId>` (new notification)
- `message:new` → room `user:<userId>` (new chat message) [NOT IMPLEMENTED - still using polling]

### Client → Server

- `call:offer` → SDP offer for WebRTC call
- `call:answer` → SDP answer
- `call:ice-candidate` → ICE candidate exchange
- `join` → Join a room (call-related)

## Security Features

### Implemented

- JWT authentication (jose library)
- bcrypt password hashing (12 rounds)
- Rate limiting on critical endpoints
- Helmet security headers
- CORS whitelist
- File upload validation (magic bytes)
- Role-based access control
- Audit logging for sensitive operations
- Socket.IO authentication in handshake
- Doctor verification workflow
- Demo mode toggle (env-based)

### Security Gaps (to be fixed)

- JWT stored in localStorage (should use httpOnly cookies)
- Chat messages include `senderId` from client (impersonation risk)
- No CSRF protection
- Weak `z.any()` schemas for WebRTC signaling
- TURN credentials in frontend env vars
- No refresh token rotation
- Polling chat instead of real-time
- No pagination on list endpoints
- Base64 images in JSON responses
- No input sanitization for user-generated content
- Minimal password policy (6 chars minimum)

## External Dependencies

### Backend

- **express**: Web framework
- **socket.io**: Real-time WebSocket communication
- **mongoose**: MongoDB ODM (optional)
- **bcryptjs**: Password hashing
- **jose**: JWT signing/verification
- **helmet**: Security headers
- **compression**: Response compression
- **express-rate-limit**: Rate limiting
- **@google/genai**: Gemini AI SDK
- **dotenv**: Environment variables
- **zod**: Runtime validation

### Frontend

- **React 19**: UI framework
- **react-dom 19**: React DOM rendering
- **socket.io-client**: Socket.IO client
- **lucide-react**: Icons
- **recharts**: Charts
- **motion**: Animations
- **tailwindcss 4**: Styling

## Environment Variables

### Required

- `GEMINI_API_KEY`: Google Gemini API key
- `JWT_SECRET`: JWT signing secret (auto-generated in dev, required in prod)
- `MONGODB_URI`: MongoDB connection string (optional, falls back to JSON files)

### Optional

- `NODE_ENV`: `development` | `production`
- `PORT`: Server port (default: 3000)
- `ENABLE_DEMO`: Enable demo login endpoint (default: true in dev, false in prod)
- `ALLOWED_ORIGINS`: CORS allowed origins (comma-separated)

## File Structure

```
.
├── server.ts                    # Main server (Express + Socket.IO + all routes)
├── routes/
│   └── patientRecords.ts        # Patient record endpoints (medical history, scans, diagnoses)
├── src/
│   ├── types.ts                 # TypeScript type definitions
│   ├── shared/
│   │   ├── schemas.ts           # Zod validation schemas
│   │   └── specialties.ts       # Medical specialties data
│   ├── security/
│   │   ├── access-control.ts    # Authorization helpers
│   │   ├── auth-config.ts       # Auth configuration helpers
│   │   ├── diagnosis-review.ts  # Diagnosis review helpers
│   │   ├── file-validation.ts   # File upload validation
│   │   └── gemini-analysis.ts   # Gemini AI response parsing
│   ├── lib/
│   │   ├── api.ts               # Frontend API client
│   │   └── socket.ts            # Frontend Socket.IO client
│   ├── hooks/                   # React hooks
│   └── components/              # React components
├── data/                        # JSON storage files (dev mode)
└── docs/                        # Documentation
```

## Route Security Audit Table (Step 0.3)

| Route                                               | Auth Required? | Role Check     | Ownership Check                      | Validated by Zod?                               |
| --------------------------------------------------- | -------------- | -------------- | ------------------------------------ | ----------------------------------------------- |
| POST `/api/auth/login`                              | No             | No             | N/A                                  | **GAP** - manual validation only                |
| POST `/api/auth/register`                           | No             | No             | N/A                                  | **GAP** - manual validation only                |
| POST `/api/auth/demo`                               | No             | No             | N/A                                  | **GAP** - no validation                         |
| GET `/api/auth/me`                                  | Yes            | No             | Self only                            | No                                              |
| GET `/api/config`                                   | No             | No             | N/A                                  | No                                              |
| GET `/api/specialties`                              | Yes            | No             | No                                   | No                                              |
| POST `/api/specialties`                             | Yes            | Admin only     | N/A                                  | **GAP** - manual only                           |
| PATCH `/api/specialties/:id`                        | Yes            | Admin only     | N/A                                  | **GAP** - manual only                           |
| DELETE `/api/specialties/:id`                       | Yes            | Admin only     | N/A                                  | No                                              |
| GET `/api/audit-logs`                               | Yes            | Admin only     | N/A                                  | No                                              |
| GET `/api/notifications`                            | Yes            | No             | Yes (implicit - user's own)          | No                                              |
| POST `/api/notifications/:id/read`                  | Yes            | No             | ✅ Yes (recipientId check)           | No                                              |
| GET `/api/notifications/unread-count`               | Yes            | No             | Yes (implicit)                       | No                                              |
| GET `/api/notifications/by-type/:type`              | Yes            | No             | Yes (implicit)                       | No                                              |
| POST `/api/notifications/mark-all-read`             | Yes            | No             | Yes (implicit)                       | No                                              |
| GET `/api/dashboard/stats`                          | Yes            | Yes (implicit) | N/A                                  | No                                              |
| GET `/api/patients`                                 | Yes            | Doctor/Admin   | N/A                                  | No                                              |
| PATCH `/api/patients/:id`                           | Yes            | No             | **GAP** - weak check                 | **GAP**                                         |
| PATCH `/api/patients/:id/assignments`               | Yes            | Admin only     | N/A                                  | **GAP**                                         |
| GET `/api/patients/:patientId/medical-history`      | Yes            | No             | Yes (`canAccessPatient`)             | No                                              |
| GET `/api/patients/:patientId/scans`                | Yes            | No             | Yes (`canAccessPatient`)             | No                                              |
| GET `/api/patients/:patientId/diagnoses`            | Yes            | No             | Yes (`canAccessPatient`)             | No                                              |
| GET `/api/scans`                                    | Yes            | No             | Yes (filtered by access)             | No                                              |
| POST `/api/scans/raw`                               | Yes            | Patient only   | N/A                                  | **GAP**                                         |
| POST `/api/diagnose`                                | Yes            | Patient only   | N/A                                  | Yes (`diagnosisRequestSchema`)                  |
| DELETE `/api/scans/:id`                             | Yes            | Patient only   | **GAP** - must verify ownership      | No                                              |
| PUT `/api/scans/:id/diagnosis`                      | Yes            | Doctor/Admin   | **GAP** - must verify access         | Yes (`diagnosisReviewSchema`)                   |
| POST `/api/chat`                                    | Yes            | No             | **GAP** - client sends senderId      | Yes (`sendMessageSchema`) but includes senderId |
| GET `/api/conversations`                            | Yes            | No             | Yes (filtered)                       | No                                              |
| GET `/api/conversations/:patientId/patient-summary` | Yes            | No             | **GAP** - must verify access         | No                                              |
| GET `/api/conversations/:patientId/messages`        | Yes            | No             | **GAP** - must verify access         | No                                              |
| POST `/api/conversations/:patientId/messages`       | Yes            | No             | **GAP** - must verify access         | **GAP**                                         |
| POST `/api/conversations/:patientId/read`           | Yes            | No             | **GAP** - must verify access         | No                                              |
| POST `/api/calls`                                   | Yes            | No             | **GAP** - must verify participants   | **GAP**                                         |
| GET `/api/calls/:patientId`                         | Yes            | No             | Yes (`canAccessCall`)                | No                                              |
| GET `/api/calls`                                    | Yes            | No             | Yes (filtered by access)             | No                                              |
| PUT `/api/calls/:id`                                | Yes            | No             | **GAP** - must verify participant    | **GAP**                                         |
| DELETE `/api/calls/:id`                             | Yes            | No             | **GAP** - must verify ownership      | No                                              |
| GET `/api/doctors`                                  | Yes            | No             | N/A                                  | No                                              |
| GET `/api/doctors/me`                               | Yes            | Doctor only    | Self only                            | No                                              |
| PATCH `/api/doctors/:id`                            | Yes            | No             | **GAP** - weak check (self or admin) | **GAP**                                         |
| GET `/api/doctor-verifications/me`                  | Yes            | Doctor only    | Self only                            | No                                              |
| POST `/api/doctor-verifications`                    | Yes            | Doctor only    | Self only                            | Yes (`verificationRequestSchema`)               |
| GET `/api/admin/stats`                              | Yes            | Admin only     | N/A                                  | No                                              |
| GET `/api/admin/doctor-verifications`               | Yes            | Admin only     | N/A                                  | No                                              |
| GET `/api/admin/doctor-verifications/:id`           | Yes            | Admin only     | N/A                                  | No                                              |
| POST `/api/admin/doctor-verifications/:id/decision` | Yes            | Admin only     | N/A                                  | **GAP**                                         |
| GET `/api/admin/doctors`                            | Yes            | Admin only     | N/A                                  | No                                              |
| POST `/api/admin/doctors/:id/status`                | Yes            | Admin only     | N/A                                  | **GAP**                                         |

### Critical Gaps Summary (Updated after Step 1.2)

1. ~~**Chat impersonation risk**~~: ✅ FIXED in Step 1.1 - Server derives from token only
2. **Ownership checks**: ✅ MOSTLY FIXED in Step 1.2:
   - ✅ POST `/api/notifications/:id/read` - has recipientId check
   - ✅ PATCH `/api/patients/:id` - verifies self/admin/assigned doctor
   - ✅ DELETE `/api/scans/:id` - verifies hasPatientAccess + specialty
   - ✅ PUT `/api/scans/:id/diagnosis` - verifies hasPatientAccess + specialty
   - ✅ POST `/api/conversations/:patientId/messages` - verifies hasPatientAccess (Step 1.1)
   - ✅ GET `/api/conversations/:patientId/patient-summary` - verifies hasPatientAccess
   - ✅ GET `/api/conversations/:patientId/messages` - verifies hasPatientAccess
   - ✅ POST `/api/calls` - IMPROVED in Step 1.2 - verifies both participants + assignment
   - ✅ PUT `/api/calls/:id` - verifies canAccessCall
   - ✅ DELETE `/api/calls/:id` - verifies canAccessCall
   - ✅ PATCH `/api/doctors/:id` - verifies self or admin
   - ⚠️ POST `/api/conversations/:patientId/read` - needs verification (minor)
   - ⚠️ POST `/api/scans/raw` - needs ownership verification (minor)
3. **Weak Zod validation**: Many endpoints still use manual validation - TO BE FIXED in later steps
4. **No CSRF protection**: TO BE FIXED in Step 1.4-1.5
5. **WebRTC signaling**: `z.any()` schemas - TO BE FIXED in Step 1.6
6. **No pagination**: List endpoints - TO BE FIXED in Phase 2

## Notes

- The server currently runs on port **5000** (changed from default 3000)
- All routes are defined inline in `server.ts` (no route modules except patientRecords)
- MongoDB is optional; system falls back to JSON file storage
- Socket.IO is set up but chat still uses polling (needs migration)
- Doctor accounts require admin approval before full access
- Base64 image handling causes large JSON payloads
