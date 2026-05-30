import { execSync } from 'node:child_process';

// Repository policy defaults; can be overridden in CI or local env.
const MAX_FILES = Number(process.env.MAX_STAGED_FILES || 12);
const MAX_LINES = Number(process.env.MAX_STAGED_LINES || 400);

// Escape hatch for rare cases where a large commit is intentional.
if (process.env.ALLOW_LARGE_COMMIT === '1') {
  process.exit(0);
}

// No-op outside a Git work tree so script is safe in generic npm contexts.
try {
  execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
} catch {
  process.exit(0);
}

const stagedFilesOutput = execSync(
  'git diff --cached --name-only --diff-filter=ACMR',
  { encoding: 'utf8' },
).trim();
const stagedFiles = stagedFilesOutput
  ? stagedFilesOutput.split('\n').filter(Boolean)
  : [];

if (stagedFiles.length === 0) {
  process.exit(0);
}

const numstatOutput = execSync(
  'git diff --cached --numstat --diff-filter=ACMR',
  {
    encoding: 'utf8',
  },
).trim();

const totalChangedLines = numstatOutput
  .split('\n')
  .filter(Boolean)
  .reduce((sum, line) => {
    // numstat format is: "<added>\t<removed>\t<path>".
    const [added, removed] = line.split('\t');
    const parsedAdded = Number(added);
    const parsedRemoved = Number(removed);
    const safeAdded = Number.isFinite(parsedAdded) ? parsedAdded : 0;
    const safeRemoved = Number.isFinite(parsedRemoved) ? parsedRemoved : 0;
    return sum + safeAdded + safeRemoved;
  }, 0);

if (stagedFiles.length > MAX_FILES || totalChangedLines > MAX_LINES) {
  console.error(
    [
      'Commit too large for this repository policy.',
      `Staged files: ${stagedFiles.length} (max ${MAX_FILES})`,
      `Changed lines: ${totalChangedLines} (max ${MAX_LINES})`,
      'Split this into smaller commits or bypass once with ALLOW_LARGE_COMMIT=1.',
    ].join('\n'),
  );
  process.exit(1);
}
