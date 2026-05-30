import { execSync } from 'node:child_process';

const IGNORED_PATTERNS = [/^app\/.*\.(apk|aab)$/i];

try {
  execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
} catch {
  process.exit(0);
}

const trackedFilesOutput = execSync('git ls-files', {
  encoding: 'utf8',
}).trim();

if (!trackedFilesOutput) {
  process.exit(0);
}

const trackedFiles = trackedFilesOutput.split('\n').filter(Boolean);
const invalidFiles = trackedFiles.filter((filePath) => {
  if (IGNORED_PATTERNS.some((pattern) => pattern.test(filePath))) {
    return false;
  }

  return filePath !== filePath.toLowerCase();
});

if (invalidFiles.length > 0) {
  console.error(
    [
      'File names must be lowercase.',
      'Rename these files to lowercase:',
      ...invalidFiles.map((filePath) => `- ${filePath}`),
    ].join('\n'),
  );
  process.exit(1);
}
