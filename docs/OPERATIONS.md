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

The recommended demo layout is one Render web service. Its build creates the Vite `dist/` assets, and the Express server serves those assets and the API from the same origin. Do not set `VITE_API_BASE`; the client uses relative URLs. Keep Socket.IO/WebSockets enabled.

Configure these values in the Render service's environment settings:

| Variable | Where | Notes |
| --- | --- | --- |
| `ALLOWED_ORIGINS` | Render service | Exact HTTPS URL of the Render service; enter it after Render assigns the URL |
| `COOKIE_SAME_SITE` | Render service | `lax`; cookies are same-origin, `Secure`, and `HttpOnly` in production |
| `JWT_SECRET` | Render service | Unique random secret of at least 32 bytes; generate it in Render |
| `MONGODB_URI` | Render service and local seed run | Isolated staging Atlas database; never seed a database containing real patient data |
| `STORAGE_DRIVER` | Render service | Set to `s3` |
| `S3_BUCKET_NAME`, `S3_REGION`, `S3_ENDPOINT` | Render service | Private R2 bucket and its S3 endpoint |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Render service | R2 credentials limited to the staging bucket |
| `GEMINI_API_KEY` | Render service | Optional for demo; required only to exercise live AI analysis |
| `GEMINI_MODEL` | Render service | Optional; defaults to `gemini-2.5-flash` and configures diagnosis, chat, and audio processing |
| `TURN_URL`, `TURN_USERNAME`, `TURN_CREDENTIAL` | Render service | Configure a TURN service for reliable calls across networks |

To verify Gemini credentials and model availability from a trusted local environment, load `GEMINI_API_KEY` into the environment and run `npm run check:gemini`. The command sends a tiny text prompt, prints only a success/failure category and model name, and never prints the API key or raw provider error.

`render.yaml` defines a single service with `VITE_API_BASE` unset and `ALLOWED_ORIGINS` marked `sync: false`; fill that value with the service's exact HTTPS URL after creation. Create a private R2 bucket and keep its credentials in Render's secret settings. In Atlas Network Access, add Render's published outbound CIDR ranges for the service region and use a staging-scoped database user. Do not open access to `0.0.0.0/0`.

The GitHub Actions workflow runs lint, Node and browser tests, dependency audit, and the production build on pushes and pull requests. After those checks pass on `main`, it triggers a Render deployment when the `RENDER_DEPLOY_HOOK_URL` secret is configured in the GitHub `staging` environment. The workflow never prints the hook URL; if it is absent, the deployment is explicitly skipped with a warning. A successful trigger is not proof that the service is healthy—verify `/readyz` and run the staging smoke test separately.

### Production-path HTTP smoke test

The smoke script creates a uniquely named synthetic patient and pending doctor, approves the doctor with the supplied admin account, records patient consent and doctor assignment, submits a generated sample PNG to the diagnosis endpoint, records a doctor review, verifies the patient's review notification and a two-way chat, then logs out each account. It prints only step names and HTTP status codes. The created fake accounts and records are intentionally left in the database; run it only against an isolated staging database.

Start the built server with `NODE_ENV=production`, the isolated staging `MONGODB_URI`, a valid `JWT_SECRET`, HTTPS `ALLOWED_ORIGINS`, and the configured storage driver. The diagnosis step also requires a working `GEMINI_API_KEY`; use staging storage (`STORAGE_DRIVER=local` for an isolated local run if permitted, or `s3` for deployed staging). Build and start the application:

```powershell
npm run build
npm start
```

In another terminal, securely load the three smoke variables from a secret manager, without printing or putting the admin password in shell history:

```powershell
$env:BASE_URL = "http://127.0.0.1:3000"
# Load ADMIN_EMAIL and ADMIN_PASSWORD from the staging secret store.
npm run smoke
```

For a deployed Render staging service, use its HTTPS URL as `BASE_URL`. The smoke command does not create an admin, seed the database, or configure external services; complete those owner actions first.

The service health check is `GET /readyz`; `/healthz` only indicates that the process is alive. After deployment, verify `/readyz`, login and cookie refresh, signed object URLs, Socket.IO connection/recovery, and the staging smoke/load tests. Render Free services sleep after 15 minutes without inbound traffic and use an ephemeral filesystem, so this layout is for fake-data staging/demo only—not real patient data or continuous availability. Review [R2 pricing and free-tier limits](https://developers.cloudflare.com/r2/pricing/).

The Vercel frontend plus a separate Render API remains optional but is not recommended: cross-site cookies may be blocked or restricted by browsers. If that split is intentionally used, `vercel.json` is retained for compatibility; Vite's HTTPS API-origin check runs only on Vercel builds. See [the hosting decision](DECISIONS.md).

Creating provider accounts, entering secrets, adding Atlas network ranges, and verifying the real Render URL remain owner actions. This repository cannot perform or certify those external steps.

## Local container stack

For an isolated local stack, copy `.env.example` to `.env`, set a unique local `JWT_SECRET` and MinIO username/password, then run:

```powershell
docker compose up --build
```

The Compose stack starts the app, MongoDB, and MinIO; MinIO creates the private development bucket on first start. The database and object data use named Docker volumes. These Compose credentials and volumes are for local testing only, not production.

## Current environment status

The repository environment used for the 2026-12-09 pagination benchmark has no working local MongoDB service or MongoDB Database Tools installed. The backup and scratch-restore workflow is documented but has not yet been exercised here; do not treat this as a verified production backup until a restore is completed on an isolated database.

The current development environment has a MongoDB Atlas URI configured, but its connection attempt failed. The development server now falls back to in-memory demo storage and serves the UI; this does not provide persistence and must not be used as a production database. Configure the API host's Atlas network access and database user before deployment.
Docker Compose configuration now validates with local defaults and service health checks. Live container startup remains pending until Docker Engine/WSL is available and the stack is started successfully.
