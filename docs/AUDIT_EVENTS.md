# Audit Events Documentation

This document describes all audit events logged by the Medical Diagnosis System for security monitoring and compliance.

## Step 1.9: Comprehensive Audit Logging

All sensitive operations are logged with the following information:
- **Actor**: User who performed the action (ID, name, role)
- **Action**: Type of operation performed
- **Entity**: Type of resource affected
- **Entity ID**: Specific resource identifier
- **IP Address**: Client IP address
- **User Agent**: Browser/client information
- **Timestamp**: When the action occurred (ISO 8601 format)

## Authentication Events

### login
- **Action**: `login`
- **Entity**: `user`
- **Description**: User successfully authenticated
- **Trigger**: POST /api/auth/login (success)

### logout
- **Action**: `logout`
- **Entity**: `user`
- **Description**: User logged out (Step 1.9: Added)
- **Trigger**: POST /api/auth/logout

### demo_login
- **Action**: `demo_login`
- **Entity**: `user`
- **Description**: User logged in via demo account (development only)
- **Trigger**: POST /api/auth/demo

### register
- **Action**: `register`
- **Entity**: `user`
- **Description**: New user account created
- **Trigger**: POST /api/auth/register

## Data Modification Events

### patient.update
- **Action**: `patient.update`
- **Entity**: `patient`
- **Description**: Patient profile information updated
- **Trigger**: PATCH /api/patients/:id
- **Who Can**: Admin, the patient themselves, assigned doctors

### doctor.update
- **Action**: `doctor.update`
- **Entity**: `doctor`
- **Description**: Doctor profile information updated (Step 1.9: Added)
- **Trigger**: PATCH /api/doctors/:id
- **Who Can**: Admin, the doctor themselves

### scan.upload
- **Action**: `scan.upload`
- **Entity**: `examination`
- **Description**: New medical scan uploaded and analyzed
- **Trigger**: POST /api/diagnose
- **Who Can**: Patients (for themselves), Doctors (for assigned patients), Admins

### scan.update_diagnosis
- **Action**: `scan.update_diagnosis`
- **Entity**: `examination`
- **Description**: Doctor updated AI diagnosis for a scan
- **Trigger**: PUT /api/scans/:id/diagnosis
- **Who Can**: Doctors (specialty match), Admins

### diagnosis_review.create
- **Action**: `diagnosis_review.create`
- **Entity**: `diagnosis_review`
- **Description**: Doctor created a diagnosis review (approve/reject/request more info)
- **Trigger**: POST /api/scans/:id/reviews
- **Who Can**: Doctors (specialty match), Admins

## Admin Actions

### doctor.verify
- **Action**: `doctor.verify`
- **Entity**: `doctor`
- **Description**: Admin approved doctor verification
- **Trigger**: PATCH /api/admin/verify-doctor/:id (approve)
- **Who Can**: Admins only

### doctor.reject
- **Action**: `doctor.reject`
- **Entity**: `doctor`
- **Description**: Admin rejected doctor verification
- **Trigger**: PATCH /api/admin/verify-doctor/:id (reject)
- **Who Can**: Admins only

### doctor.suspend
- **Action**: `doctor.suspend`
- **Entity**: `doctor`
- **Description**: Admin suspended doctor account
- **Trigger**: PATCH /api/admin/verify-doctor/:id (suspend)
- **Who Can**: Admins only

### verification_request.submit
- **Action**: `verification_request.submit`
- **Entity**: `verification_request`
- **Description**: Doctor submitted documents for verification
- **Trigger**: POST /api/doctors/verify
- **Who Can**: Doctors only

### verification_request.review
- **Action**: `verification_request.review`
- **Entity**: `verification_request`
- **Description**: Admin reviewed verification request (status change)
- **Trigger**: PATCH /api/admin/verification-requests/:id
- **Who Can**: Admins only

## Communication Events

### conversation.message
- **Action**: `conversation.message`
- **Entity**: `conversation`
- **Description**: Message sent in doctor-patient conversation
- **Trigger**: POST /api/conversations/:patientId/messages
- **Who Can**: Patient, assigned doctor

### call.create
- **Action**: `call.create`
- **Entity**: `call`
- **Description**: Voice/video call record created with transcription
- **Trigger**: POST /api/calls
- **Who Can**: Patients, Doctors

## Access Pattern Monitoring

### Failed Login Attempts
- Tracked via login lockout mechanism (Step 1.3)
- Not logged as audit events but stored in memory
- Max 5 attempts per 15 minutes

### Rate Limit Violations
- Tracked via rate limiters (Steps 1.5, 1.6)
- Exposed via RateLimit-* headers
- Not logged as audit events (too noisy)

## Audit Log Storage

### Development Mode
- Stored in: `data/audit-logs.json`
- Format: JSON array
- Persistence: File system

### Production Mode (MongoDB)
- Collection: `medicalauditlogs`
- Indexed by: `actorId`, `action`, `createdAt`
- Retention: Configurable (default: unlimited)

## Audit Log Access

### GET /api/audit-logs
- **Who Can**: Admins only
- **Returns**: Last 100 audit log entries, newest first
- **Purpose**: Security monitoring and compliance auditing

## Security Considerations

1. **Audit logs are immutable**: Once created, they cannot be modified or deleted via API
2. **Sensitive data exclusion**: Passwords, tokens, and medical image data are never logged
3. **IP address logging**: Helps detect unauthorized access patterns
4. **User agent logging**: Helps identify suspicious clients
5. **Timestamp precision**: ISO 8601 format with timezone for accurate forensics

## Future Enhancements (Not in Scope for Step 1.9)

- Automated alerts for suspicious patterns
- Audit log export to SIEM systems
- Compliance reports (HIPAA, GDPR)
- Long-term archive to cold storage
- Audit log signing/verification for tamper-proofing
