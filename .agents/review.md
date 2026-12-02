# Code Review: Replace fetch() calls with api client

## Review Date
2026-12-02

## Scope
Replace all fetch() calls in src/components/*.tsx with the secure api client from src/lib/api.ts

## Summary
**CHANGES_REQUESTED** - Critical blocker found: useNotifications.ts hook still uses native fetch() calls

## Verification Evidence Review
- Commit message claims: "npm run lint: PASSED (TypeScript compilation successful)"
- Commit message claims: "npm test: PASSED (38/38 tests passed)"
- Files claimed to be updated: AdminPanel.tsx, Auth.tsx, ChatWidget.tsx, DoctorDashboard.tsx, PatientView.tsx, PatientDoctorChat.tsx, VoiceCallModal.tsx, MedicalChatbotPanel.tsx, api.ts

## Findings

### BLOCKER 1: useNotifications.ts still uses native fetch()
**File**: `src/hooks/useNotifications.ts`
**Lines**: 51, 162, 199
**Evidence**:
```typescript
// Line 51
const response = await fetch(`/api/notifications`, {
  headers: {
    Authorization: `Bearer ${token || ""}`,
  },
});

// Line 162
const response = await fetch(`/api/notifications/${notificationId}/read`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token || ""}`,
  },
});

// Line 199
const response = await fetch(`/api/notifications/mark-all-read`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token || ""}`,
  },
});
```

**Consequence**: 
- These notification API calls will fail with 401 Unauthorized because they manually add the Authorization header instead of using the api client
- The notification system will break for all users (doctors and patients)
- Unread notification counts won't load
- Mark as read functionality will fail

**Required Correction**:
Replace the three fetch() calls in useNotifications.ts with api client:

Line 51:
```typescript
import { api } from "../lib/api";

const response = await api.get(`/api/notifications`);
```

Line 162:
```typescript
const response = await api.post(`/api/notifications/${notificationId}/read`);
```

Line 199:
```typescript
const response = await api.post(`/api/notifications/mark-all-read`);
```

Remove the manual Authorization header construction since the api client handles this automatically.

## Files Correctly Modified
✓ src/components/AdminPanel.tsx - api.get(), api.post() used correctly
✓ src/components/Auth.tsx - already had api import
✓ src/components/ChatWidget.tsx - api.get() used correctly
✓ src/components/DoctorDashboard.tsx - api.get(), api.post(), api.put(), api.patch() used correctly
✓ src/components/PatientView.tsx - api.get(), api.post(), api.patch(), api.delete() used correctly
✓ src/components/PatientDoctorChat.tsx - api.get(), api.post() used correctly
✓ src/components/VoiceCallModal.tsx - api.post() used correctly
✓ src/components/MedicalChatbotPanel.tsx - api.post() used correctly
✓ src/App.tsx - api.get() used correctly
✓ src/lib/api.ts - import.meta.env fix applied correctly

## No fetch() calls found in:
- Other component files (DoctorNotificationBell.tsx, LiveCallModal.tsx, PatientNotificationBell.tsx)
- useLiveCall.ts hook

## Expected Behavior Verification
The api client correctly:
- Adds Authorization header to same-origin requests automatically
- Handles 401 responses by clearing tokens
- Provides convenience methods (get, post, put, patch, delete)
- Handles import.meta.env gracefully in test environment

## Out of Scope (Not Blockers)
- The api.ts file itself uses `fetch()` on line 28 - this is correct as it's the wrapper implementation
- Function names containing "fetch" (fetchUsers, fetchConversations, etc.) are not actual fetch() calls

## Verdict
**CHANGES_REQUESTED**

The notification system is a critical user-facing feature. Without fixing useNotifications.ts, users cannot see their notifications, which breaks the doctor-patient communication flow.
