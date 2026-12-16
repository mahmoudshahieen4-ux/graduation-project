# Database backups, restores, and migrations

## MongoDB backup

Use a recent MongoDB Database Tools release compatible with the server version. Store backups outside the repository because they contain patient and doctor data. Protect the directory with the same access controls and encryption used for production data.

The example below is a database archive, not a point-in-time snapshot while writes continue. For point-in-time consistency, use the managed provider's backup/PITR facility or follow MongoDB's topology-specific `mongodump --oplog` procedure for a replica set. See the official [`mongodump` documentation](https://www.mongodb.com/docs/database-tools/mongodump/) and [`mongorestore` documentation](https://www.mongodb.com/docs/database-tools/mongorestore/).

In PowerShell, load `MONGODB_URI` from the deployment secret store without printing it, then set the database name explicitly:

```powershell
$env:APP_DB_NAME = "medical_diagnostic_app"
$backupDir = "D:\secure-backups\medical-app"
New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupFile = Join-Path $backupDir "medical-app-$stamp.archive.gz"

mongodump --uri="$env:MONGODB_URI" --db="$env:APP_DB_NAME" --archive="$backupFile" --gzip
if ($LASTEXITCODE -ne 0) { throw "mongodump failed with exit code $LASTEXITCODE" }
Get-FileHash -Algorithm SHA256 -LiteralPath $backupFile
```

Run and verify a backup before each production migration and on the scheduled backup cadence. Keep the generated hash with the backup metadata; do not commit archives, hashes, or connection strings to source control.

## Restore to an isolated scratch database

Never use a production URI as the restore target. Start a local MongoDB instance or provision an isolated non-production instance, then set `SCRATCH_MONGODB_URI` to that target. The following namespace mapping restores the source archive into a database named `<APP_DB_NAME>_restore_scratch`:

```powershell
$env:APP_DB_NAME = "medical_diagnostic_app"
$env:SCRATCH_MONGODB_URI = "mongodb://127.0.0.1:27017"
$backupFile = "D:\secure-backups\medical-app\medical-app-YYYYMMDD-HHMMSS.archive.gz"
$scratchDb = "$($env:APP_DB_NAME)_restore_scratch"

$scratchUri = "$($env:SCRATCH_MONGODB_URI.TrimEnd('/'))/$scratchDb"
$existingCollections = mongosh $scratchUri --quiet --eval 'db.getCollectionNames().length'
if ($LASTEXITCODE -ne 0) { throw "Could not inspect the scratch database" }
if ([int]$existingCollections -ne 0) { throw "Scratch database must be empty before restore: $scratchDb" }

mongorestore --uri="$env:SCRATCH_MONGODB_URI" `
  --nsFrom="$($env:APP_DB_NAME).*" `
  --nsTo="$scratchDb.*" `
  --archive="$backupFile" --gzip
if ($LASTEXITCODE -ne 0) { throw "mongorestore failed with exit code $LASTEXITCODE" }

mongosh $scratchUri --quiet --eval 'db.getCollectionNames().map(name => `${name}: ${db.getCollection(name).countDocuments()}`).join("\n")'
```

Compare the restored collection counts with the source backup manifest, inspect representative records, and start the application against the scratch URI to verify the required reads. Record the restore date, tool versions, source backup hash, collection counts, and result. Do not pass `--drop` to a production target. Remove a scratch database only after confirming its exact name and that no investigation depends on it.

## Migration policy

1. Review the migration script and its expected source and target fields. Confirm it is safe to rerun or document why it is a one-time operation.
2. Take and hash a fresh backup. Restore that archive to the isolated scratch database and record the successful restore before changing production data.
3. Run the migration against scratch first. Compare source and target record counts, inspect representative migrated records, and check application reads and writes.
4. Schedule production migrations for a maintenance window. Keep a second verified backup and a rollback plan available; do not delete legacy fields or source files until post-migration checks pass.
5. Record the migration version, operator, start/end time, affected collections, failures, and rollback outcome in the deployment log.

For the current object-storage migration, review `scripts/migrate-to-storage.ts` and `docs/STORAGE.md` before execution. The script must be run with the intended database URI and storage configuration; verify both MongoDB records and stored objects after it completes.

## Synthetic staging data and load tests

The seed utility creates fictional accounts and scan records only. Never run it against production or a database containing real patient data.

```powershell
$env:NODE_ENV = "development"
$env:SEED_ALLOW_REMOTE_MONGODB = "true"
npm run seed
```

Load `MONGODB_URI` and `SEED_PASSWORD` from a secret manager into the local process environment without echoing either value. Use only an isolated staging Atlas database. The script refuses `NODE_ENV=production`, requires explicit `SEED_ALLOW_REMOTE_MONGODB=true` for a remote URI, and creates 50 fake doctors (two per configured specialty), 2,000 patients, 10,000 scans, reviews, conversations, and notifications. All accounts use the supplied `SEED_PASSWORD`, which is never printed. `npm run seed -- --reset` removes only the `@seed.test` users and associated records before rebuilding them.

## Production admin bootstrap

The API deliberately disables demo login and public admin registration in production. To create the initial admin, load `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`, and `MONGODB_URI` from a secure secret manager into the environment. The password must be at least 12 characters. Then run the explicit one-time command:

```powershell
$env:NODE_ENV = "production"
npm run create-admin
```

The command normalizes the email, stores only a bcrypt hash, never prints the password, and closes the MongoDB connection. It is idempotent: an existing admin is reported as `Admin already exists.`; it refuses to change the role of an existing non-admin account. After creation, use the normal `/api/auth/login` flow to verify the admin account. Never place the password in shell history or commit it to the repository.

Install k6 separately, seed an isolated development/staging database, then supply the first patient and doctor shown by the seed output:

```powershell
$env:BASE_URL = "https://staging.example.test"
$env:SEED_PATIENT_EMAIL = "patient-00001@seed.test"
$env:SEED_DOCTOR_EMAIL = "doctor-0001@seed.test"
npm run loadtest
```

Load `SEED_PASSWORD` from the same secure environment used by the seed command. The load script exercises login, paginated scan listing, a doctor diagnosis edit, and patient messaging. It limits itself to one virtual user and five iterations to avoid triggering application rate limits. It checks the scan-list p95 target of 500 ms; run against staging and record the actual result below before treating the target as verified. Never share load-test credentials or output containing cookies.

### Latest load-test result

- Status: not run; k6 and an isolated MongoDB staging database are not available in the repository environment.

## Staging deployment layout

The selected layout is a static Vercel frontend plus a separately hosted, long-running Node.js API. The API must support Socket.IO/WebSockets; do not deploy `server.ts` as a Vercel serverless function. Keep one API instance until refresh-token revocation and Socket.IO state use shared storage/adapter support.

Configure these values in their respective provider secret/environment settings:

| Variable | Where | Notes |
| --- | --- | --- |
| `VITE_API_BASE` | Vercel build environment | HTTPS origin of the persistent API, no trailing slash |
| `ALLOWED_ORIGINS` | API | Exact HTTPS frontend origin(s), comma-separated |
| `COOKIE_SAME_SITE` | API | Use `none` when the Vercel and API domains are cross-site; production cookies remain `Secure` and `HttpOnly` |
| `JWT_SECRET` | API | Unique random secret of at least 32 bytes |
| `MONGODB_URI` | API and staging seed job | Isolated staging MongoDB database; never use production URI for seed runs |
| `STORAGE_DRIVER` | API | Set to `s3` |
| `S3_BUCKET_NAME`, `S3_REGION` | API | Private bucket; set `S3_ENDPOINT` for R2/MinIO-compatible endpoints |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | API, if needed | Prefer workload identity/role credentials when supported |
| `GEMINI_API_KEY` | API | Optional for demo; required only to exercise live AI analysis |
| `TURN_URL`, `TURN_USERNAME`, `TURN_CREDENTIAL` | API | Configure a TURN service for reliable calls across networks |

Set the API provider's health check to `GET /readyz`; `GET /healthz` only indicates that the process is alive. Before connecting Vercel to the API, verify HTTPS, cookie issuance/refresh/logout, CORS from the exact frontend origin, Socket.IO reconnect, signed object URLs, and the staging load test. Use only synthetic fixtures until privacy, clinical-safety, and jurisdiction-specific legal review is complete.

This repository cannot create provider accounts, set deployment secrets, configure DNS, or certify legal/clinical compliance. Those remain owner actions; record the real staging URLs and successful checks here after deployment.

## Local container stack

For an isolated local stack, copy `.env.example` to `.env`, set a unique local `JWT_SECRET` and MinIO username/password, then run:

```powershell
docker compose up --build
```

The Compose stack starts the app, MongoDB, and MinIO; MinIO creates the private development bucket on first start. The database and object data use named Docker volumes. These Compose credentials and volumes are for local testing only, not production.

## Current environment status

The repository environment used for the 2026-12-09 pagination benchmark has no local MongoDB service or MongoDB Database Tools installed. The backup and scratch-restore workflow is documented but has not yet been exercised here; do not treat this as a verified production backup until a restore is completed on an isolated database.
