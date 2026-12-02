# Admin Access Policy - Medical Data

## Decision: Restricted Access with Mandatory Audit

**Date:** 2025-01-XX
**Status:** Implemented

### Policy
Admins have **read-only access** to medical data for support and troubleshooting purposes, with mandatory audit logging including access reason.

### Access Rights
Admins can:
- ✅ View user accounts (all roles)
- ✅ View aggregated statistics
- ✅ View audit logs
- ✅ Manage doctor verifications
- ✅ View patient medical data **with reason** (support cases only)

Admins cannot:
- ❌ Modify patient medical data
- ❌ Delete scans or diagnoses
- ❌ Access without logged reason

### Implementation
1. All admin reads of patient data require `reason` parameter
2. Audit log created before data access (fail-closed)
3. Failed audit = access denied (no data returned)
4. Reason stored in audit log for compliance

### Routes Affected
- GET /api/scans/:id (admin override)
- GET /api/patients/:id (medical data)
- GET /api/conversations/:patientId/messages (admin view)

### Audit Log Format
```json
{
  "action": "admin.view_patient_data",
  "actorId": "admin-123",
  "actorName": "Admin User",
  "entityType": "patient",
  "entityId": "patient-456",
  "reason": "Support ticket #789 - patient reported missing scan",
  "timestamp": "2025-01-XX"
}
```

### Compliance
- HIPAA: Access reason documented
- GDPR: Purpose limitation, audit trail
- Internal: Accountability, no abuse

### Rationale
Restricting admin to aggregates-only would prevent legitimate support operations. Mandatory audit with reason balances operational needs with security and compliance requirements.
