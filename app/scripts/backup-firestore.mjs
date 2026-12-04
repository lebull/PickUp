// Creates a managed Firestore export in a GCS bucket. The result can be
// restored from the Google Cloud Console (Firestore > Import/Export > Import).
// Requires the gcloud CLI, logged in with access to the project and bucket.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const rc = JSON.parse(
  readFileSync(new URL('../../.firebaserc', import.meta.url), 'utf-8'),
);
const project = process.env.FIREBASE_PROJECT ?? rc.projects.default;
const bucket = process.env.BACKUP_BUCKET ?? `${project}-firestore-backups`;
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const destination = `gs://${bucket}/${stamp}`;

console.log(`Exporting Firestore (${project}) to ${destination}`);

const result = spawnSync(
  'gcloud',
  ['firestore', 'export', destination, `--project=${project}`],
  { stdio: 'inherit', shell: true },
);

if (result.status !== 0) {
  console.error(
    `\nExport failed. Ensure gcloud is installed/authenticated and the bucket exists:\n` +
      `  gcloud storage buckets create gs://${bucket} --project=${project} --location=<same as Firestore>`,
  );
  process.exit(result.status ?? 1);
}

console.log(
  `\nBackup complete: ${destination}\n` +
    `Restore: Cloud Console > Firestore > Import/Export > Import, choose the\n` +
    `.overall_export_metadata file inside that folder.`,
);
