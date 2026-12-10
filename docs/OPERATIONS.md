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

## Current environment status

The repository environment used for the 2026-12-09 pagination benchmark has no local MongoDB service or MongoDB Database Tools installed. The backup and scratch-restore workflow is documented but has not yet been exercised here; do not treat this as a verified production backup until a restore is completed on an isolated database.
