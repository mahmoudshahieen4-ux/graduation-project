# AI Doctor Security and Integration Audit

**Audit date:** 2026-11-23  
**Scope:** Focused read-only review of the current backend authorization, persistence, notifications, audit logging, Gemini integration, and medical data handling.

## Findings

| # | Severity | File(s) | Lines | Finding and impact | Confidence |
|---|----------|---------|-------|--------------------|------------|
| 1 | 🟠 HIGH | `server.ts` | 817-887, 917-962, 1397-1438, 1503-1591 | Doctor APIs do not consistently require an assignment or explicit case authorization. Specialty matching is used for some reads, while patient updates, scan mutations, calls, and conversations lack equivalent access checks. This creates cross-patient and cross-doctor access/modification risk. | 10/10 |
| 2 | 🟠 HIGH | `server.ts` | 933-995 | Diagnosis review replaces the stored AI result and has no immutable revision history. Any doctor/admin can review any scan without a case-authorization check. | 10/10 |
| 3 | 🟠 HIGH | `server.ts` | 16, 320-324, 451-488 | The application has a known fallback JWT signing secret and assigns the shared password `123456` to seed/demo accounts. If these defaults are used in a deployed environment, tokens may be forgeable and seeded accounts guessable. | 9/10 |
| 4 | 🟠 HIGH | `server.ts`, `src/components/PatientView.tsx` | `server.ts` 1047-1191; `PatientView.tsx` 806-813 | When Gemini is not configured or a request fails, the diagnosis flow falls back to fabricated diagnosis and confidence values and persists a completed scan. Demo labeling in the patient view is not consistently propagated to other consumers. | 10/10 |
| 5 | 🟡 MEDIUM | `server.ts` | 304-308, 710-751 | Mongo notifications are recipient-scoped, but offline notifications are in-memory only, do not survive restart, and have no deduplication. Repeated events can create duplicate notifications. | 9/10 |
| 6 | 🟡 MEDIUM | `server.ts` | 1623-1655 | Socket.IO permits unauthenticated room registration and trusts caller-supplied signaling identities, enabling user impersonation and exposure/manipulation of call signaling. | 9/10 |
| 7 | 🟡 MEDIUM | `server.ts`, `audit-logs.routes.js`, `src/components/AdminPanel.tsx` | `server.ts` 727-751; `audit-logs.routes.js` 5-29; `AdminPanel.tsx` 68-81 | Sensitive operations have no demonstrated persisted audit writes. Admin UI activity entries are hardcoded, and the standalone audit route lacks authentication and admin-role protection. | 9/10 |

## Audit-area status

- **Doctor authorization:** Not consistently enforced. Specialty matching alone does not establish a patient assignment. Potential IDOR paths were identified by code review; no live modified-ID API attempts were executed.
- **MongoDB persistence:** Core scan and account paths use MongoDB when enabled. Notification persistence is Mongo-only; offline notifications and conversations are memory-backed. A separate persisted reports/diagnoses workflow and restart persistence were not demonstrated. No MongoDB data was reset or deleted.
- **Notification integrity:** Listing and marking read are scoped to the authenticated recipient. Duplicate prevention is absent. Transactional ordering with scan persistence was not verified by an API test.
- **Audit logging:** No persisted login, report-access, diagnosis-review, prescription, referral, or permission-change audit events were demonstrated. Append-only/immutability controls were not demonstrated.
- **Gemini integration:** The server has a Google GenAI integration, but missing configuration or request failures can fall through to mock medical output rather than a clear unavailable response. No live Gemini request was run.
- **Medical data integrity:** Diagnosis review overwrites the initial result; immutable history was not found. Reviewer fields are set from the authenticated user in the reviewed flow, but authorization is insufficient. Consistent pending/rejected/approved labeling across all consumers was not demonstrated.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed.
- Focused API tests for IDOR/authorization, MongoDB restart persistence, notification ownership, or diagnosis approval: not found or executed.
- Live MongoDB restart behavior and configured Gemini behavior: not tested.

## Recommended remediation order

1. Enforce assignment/explicit authorization checks on every doctor-facing read and mutation, including calls and conversations.
2. Remove mock diagnosis fallback from the clinical workflow; return an explicit unavailable state when Gemini cannot analyze.
3. Require a production JWT secret and eliminate shared default credentials from deployed account provisioning.
4. Preserve AI output and diagnosis revisions; authorize reviews and expose physician-approved status only after a successful review.
5. Authenticate Socket.IO connections and derive signaling identity from the verified session.
6. Add durable, deduplicated notifications and protected append-only audit events; remove fabricated admin activity entries.

This audit was read-only. No application fixes were made.
